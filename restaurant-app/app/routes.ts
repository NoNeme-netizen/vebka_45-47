// Импортируем типы и утилиты для определения маршрутов из React Router
import { type RouteConfig, index, route } from "@react-router/dev/routes";

// satisfies RouteConfig проверяет, что массив соответствует ожидаемому типу
export default [
  // Отображает компонент из routes/home.tsx
  index("routes/home.tsx"),
  
  // Отображает компонент из routes/menu.tsx
  route("menu", "routes/menu.tsx"),
  
  // Отображает компонент из routes/cart.tsx
  route("cart", "routes/cart.tsx"),
  
  // Отображает компонент из routes/checkout.tsx
  route("checkout", "routes/checkout.tsx"),
  
  // Отображает компонент из routes/about.tsx
  route("about", "routes/about.tsx"),
] satisfies RouteConfig;