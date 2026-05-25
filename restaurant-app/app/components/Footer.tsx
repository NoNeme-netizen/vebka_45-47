// Импортируем данные о ресторане (название, адрес, телефон, часы работы)
import { restaurantInfo } from "~/data/restaurant";

// Компонент подвала (футера), отображается внизу каждой страницы
export default function Footer() {
  return (
    // Футер с тёмным фоном, верхней границей и отступами
    <footer className="bg-retro-950 text-retro-100 py-8 mt-12 border-t-4 border-retro-300">
      {/* Контейнер для центрирования контента с ограничением максимальной ширины */}
      <div className="max-w-6xl mx-auto px-4 text-center text-xs leading-loose">
        
        {/* Название ресторана (крупный шрифт) */}
        <p className="text-lg font-bold text-retro-200 mb-4">{restaurantInfo.name}</p>
        
        {/* Контактная информация: адрес */}
        <p>{restaurantInfo.address}</p>
        
        {}
        <p>{restaurantInfo.phone}</p>
        
        {/* Контактная информация: часы работы */}
        <p>{restaurantInfo.workHours}</p>
      </div>
    </footer>
  );
}