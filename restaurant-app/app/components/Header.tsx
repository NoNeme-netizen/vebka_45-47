import { Link, NavLink } from "react-router";

export default function Header() {
  return (
    <header className="bg-retro-900 text-retro-200 shadow-md border-b-4 border-retro-300">
      <nav className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold text-retro-200 tracking-wider">
          TomYumBar
        </Link>
        <div className="flex gap-8 text-xs">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "text-retro-200" : "text-retro-300 hover:text-retro-200"
            }
          >
            Главная
          </NavLink>
          <NavLink
            to="/menu"
            className={({ isActive }) =>
              isActive ? "text-retro-200" : "text-retro-300 hover:text-retro-200"
            }
          >
            Меню
          </NavLink>
          <NavLink
            to="/cart"
            className={({ isActive }) =>
              isActive ? "text-retro-200" : "text-retro-300 hover:text-retro-200"
            }
          >
            Корзина
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? "text-retro-200" : "text-retro-300 hover:text-retro-200"
            }
          >
            О нас
          </NavLink>
        </div>
      </nav>
    </header>
  );
}