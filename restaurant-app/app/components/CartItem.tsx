// Импортируем тип CartItem для типизации пропсов компонента
import type { CartItem as CartItemType } from "~/types";

// Интерфейс пропсов компонента CartItem
interface CartItemProps {
  item: CartItemType;                      // Объект товара в корзине (содержит menuItem и quantity)
  onUpdateQuantity: (id: number, quantity: number) => void; // Коллбэк для изменения количества
}

// Компонент отдельной позиции в корзине (отвечает только за отображение одного товара)
export default function CartItem({ item, onUpdateQuantity }: CartItemProps) {
  // Деструктурируем данные для удобства: информация о блюде и его количество
  const { menuItem, quantity } = item;

  return (
    // Карточка товара с ретро-стилизацией
    <div className="bg-retro-800 border-2 border-retro-300 p-4 flex items-center gap-4">
      
      {/* Изображение блюда */}
      <img
        src={menuItem.image}
        alt={menuItem.name}
        className="w-20 h-20 object-cover border border-retro-300"
      />
      
      {/* Блок с названием и ценой (с вычислением общей стоимости за позицию) */}
      <div className="flex-grow">
        <h3 className="font-bold text-retro-200 text-xs mb-1">{menuItem.name}</h3>
        <p className="text-retro-300 text-xs">
          {menuItem.price} ₽ × {quantity} = {menuItem.price * quantity} ₽
        </p>
      </div>
      
      {/* Контролы изменения количества */}
      <div className="flex items-center gap-2">
        {/* Кнопка уменьшения количества (вызывает коллбэк с quantity - 1) */}
        <button
          onClick={() => onUpdateQuantity(menuItem.id, quantity - 1)}
          className="w-8 h-8 bg-retro-600 text-retro-100 border border-retro-300 hover:bg-retro-500 transition-colors text-xs"
        >
          −
        </button>
        
        {/* Отображение текущего количества */}
        <span className="w-8 text-center text-retro-200 text-xs font-bold">{quantity}</span>
        
        {/* Кнопка увеличения количества (вызывает коллбэк с quantity + 1) */}
        <button
          onClick={() => onUpdateQuantity(menuItem.id, quantity + 1)}
          className="w-8 h-8 bg-retro-600 text-retro-100 border border-retro-300 hover:bg-retro-500 transition-colors text-xs"
        >
          +
        </button>
      </div>
    </div>
  );
}