// Импортируем Link для клиентской навигации между страницами без перезагрузки
import { Link } from "react-router";
// Импортируем данные о ресторане (название, описание и т.д.)
import { restaurantInfo } from "~/data/restaurant";

// Мета-функция для установки заголовка главной страницы (отображается во вкладке браузера)
export function meta() {
  return [{ title: "TomYumBar" }];
}

// Главный компонент домашней страницы (лендинга)
export default function HomePage() {
  return (
    // Контейнер с центрированием текста и вертикальными отступами между элементами
    <div className="text-center space-y-8">
      
      {/* Заголовок с названием ресторана из импортированных данных */}
      <h1 className="text-3xl font-bold text-retro-200 mt-12 tracking-widest">
        {restaurantInfo.name}
      </h1>
      
      {/* Короткое описание ресторана */}
      <p className="text-xs text-retro-300 max-w-2xl mx-auto leading-loose">
        Кафе и служба доставки паназиатской кухни.
        Идеальное сочетание качества и полноты вкуса.
      </p>
      
      {/* Кнопка-ссылка для перехода на страницу с меню */}
      <Link
        to="/menu"
        className="inline-block bg-retro-300 text-retro-900 px-8 py-4 text-xs font-bold hover:bg-retro-200 transition-colors border-2 border-retro-200"
      >
        Смотреть меню
      </Link>
    </div>
  );
}