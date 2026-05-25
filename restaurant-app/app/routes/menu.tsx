// Импортируем хук useState для управления состоянием активной категории
import { useState } from "react";
// Импортируем данные меню (массив блюд с категориями, ценами и т.д.)
import { menuData } from "~/data/menu";
// Импортируем компонент карточки блюда для отображения каждого элемента меню
import MenuCard from "~/components/MenuCard";
// Импортируем хук корзины для получения количества товаров и добавления новых позиций
import { useCart } from "~/hooks/useCart";
// Импортируем тип MenuItem для типизации параметров функции addToCart
import type { MenuItem } from "~/types";

// Мета-функция для установки заголовка страницы меню
export function meta() {
  return [{ title: "Меню | TomYumBar" }];
}

// Главный компонент страницы меню с фильтрацией по категориям
export default function MenuPage() {
  // Список доступных категорий для фильтрации
  const categories = ["Все", "Закуски", "Основные блюда", "Десерты", "Супы"];
  // Состояние: активная (выбранная) категория, по умолчанию "Все"
  const [activeCategory, setActiveCategory] = useState("Все");
  // Получаем из хука корзины общее количество товаров и функцию добавления
  const { totalCount, addItem } = useCart();

  // Фильтруем меню в зависимости от выбранной категории
  // Если выбрано "Все" - показываем всё меню, иначе только блюда с совпадающей категорией
  const filteredMenu =
    activeCategory === "Все"
      ? menuData
      : menuData.filter((item) => item.category === activeCategory);

  // Функция-обёртка для добавления товара в корзину (передаётся в MenuCard)
  const addToCart = (item: MenuItem) => {
    addItem(item);
  };

  return (
    <div>
      {/* Верхняя панель: заголовок и счётчик товаров в корзине */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-retro-200">Меню</h1>
        {/* Отображаем общее количество товаров в корзине (сумма всех quantity) */}
        <span className="bg-retro-800 text-retro-300 px-4 py-2 text-xs border border-retro-300">
          {totalCount} в корзине
        </span>
      </div>

      {/* Блок с кнопками-фильтрами по категориям */}
      <div className="flex gap-3 mb-8 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)} // При клике меняем активную категорию
            className={`px-4 py-2 text-xs border-2 transition-colors ${
              activeCategory === cat
                ? "bg-retro-300 text-retro-900 border-retro-200" // Активная кнопка: светлый фон
                : "bg-retro-800 text-retro-300 border-retro-600 hover:border-retro-300" // Неактивная: тёмный фон с ховером
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Сетка с карточками блюд: адаптивная (1 колонка на мобильных, 2 на планшетах, 3 на десктопе) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMenu.map((item) => (
          // Передаём в MenuCard данные блюда и функцию добавления в корзину
          <MenuCard key={item.id} item={item} onAddToCart={addToCart} />
        ))}
      </div>
    </div>
  );
}