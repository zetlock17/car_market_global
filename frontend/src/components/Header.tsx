import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import logo from "../assets/logo.jpg";

type CategoryName = "Каталог авто" | "Легковые автомобили" | "Спецтехника" | "Грузовые и пассажирские автомобили";
type CatalogRoute = "/automobiles" | "/special-vehicles" | "/cargo-passenger-vehicles";

const PHONE_DISPLAY = "+7 908 999 333 0";
const PHONE_HREF = "tel:+79089993330";
const TELEGRAM_URL = "https://t.me/car_market_global";
const WHATSAPP_URL = "https://wa.me/79089993330";

const Header = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [selectedCategory, setSelectedCategory] = useState<CategoryName>("Каталог авто");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const catalogRoutes: CatalogRoute[] = ["/automobiles", "/special-vehicles", "/cargo-passenger-vehicles"];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent): void {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target as Node)) {
        setMobileMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect((): void => {
    if (!catalogRoutes.includes(location.pathname as CatalogRoute) && location.pathname !== '/login') {
      setSelectedCategory("Каталог авто");
    }
  }, [location.pathname]);

  const handleCategorySelect = (category: CategoryName): void => {
    setSelectedCategory(category);
    setIsOpen(false);
    setMobileMenuOpen(false);
  };

  // Скролл к секции на главной странице (переходит на "/" при необходимости)
  const goToSection = (sectionId: string): void => {
    setMobileMenuOpen(false);
    setIsOpen(false);
    const scroll = () => {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(scroll, 100);
    } else {
      scroll();
    }
  };

  const anchorNav: { id: string; label: string }[] = [
    { id: "how-we-work", label: "Как мы работаем" },
    { id: "advantages", label: "Преимущества" },
    { id: "reviews", label: "Отзывы" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-gray-900/80 backdrop-blur-lg text-white border-b border-white/5">
      <div className="mx-auto max-w-7xl px-3 md:px-6 py-2.5 md:py-3 flex flex-row justify-between items-center gap-4">
        {/* Логотип */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <img
            src={logo}
            alt="Car Market Global"
            className="w-9 h-9 md:w-10 md:h-10 rounded-lg object-cover"
          />
          <span className="text-lg md:text-xl font-bold tracking-tight leading-tight">
            Car Market Global
          </span>
        </Link>

        {/* Десктоп-навигация */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center gap-1 hover:text-blue-300 transition-colors"
            >
              <span>{selectedCategory}</span>
              <span className="text-xs">▼</span>
            </button>

            {isOpen && (
              <div className="absolute left-0 mt-3 w-56 bg-gray-800 rounded-md shadow-lg py-1 z-10 border border-gray-700">
                <Link
                  to="/automobiles"
                  className="block px-4 py-2.5 text-gray-200 hover:bg-gray-700 text-sm"
                  onClick={() => handleCategorySelect("Легковые автомобили")}
                >
                  Легковые автомобили
                </Link>
                <Link
                  to="/special-vehicles"
                  className="block px-4 py-2.5 text-gray-200 hover:bg-gray-700 text-sm"
                  onClick={() => handleCategorySelect("Спецтехника")}
                >
                  Спецтехника
                </Link>
                <Link
                  to="/cargo-passenger-vehicles"
                  className="block px-4 py-2.5 text-gray-200 hover:bg-gray-700 text-sm"
                  onClick={() => handleCategorySelect("Грузовые и пассажирские автомобили")}
                >
                  Грузовые и пассажирские автомобили
                </Link>
              </div>
            )}
          </div>

          {anchorNav.map((item) => (
            <button
              key={item.id}
              onClick={() => goToSection(item.id)}
              className="hover:text-blue-300 transition-colors"
            >
              {item.label}
            </button>
          ))}

          <Link to="/contacts" className="hover:text-blue-300 transition-colors">
            Контакты
          </Link>
        </nav>

        {/* Контакты справа (десктоп) */}
        <div className="hidden lg:flex items-center gap-4 shrink-0">
          <div className="flex items-center gap-2">
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-800 hover:bg-blue-600 transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M21.94 4.72 18.9 19.06c-.23 1.02-.84 1.27-1.7.79l-4.7-3.46-2.27 2.18c-.25.25-.46.46-.95.46l.34-4.78 8.7-7.86c.38-.34-.08-.53-.59-.19L6.7 13.02l-4.64-1.45c-1.01-.32-1.03-1.01.21-1.5l18.14-6.99c.84-.31 1.57.2 1.3 1.64Z" />
              </svg>
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-800 hover:bg-green-600 transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 1.8c2.16 0 4.19.84 5.72 2.37a8.05 8.05 0 0 1 2.37 5.73c0 4.54-3.7 8.23-8.24 8.23-1.5 0-2.98-.4-4.27-1.17l-.31-.18-3.11.82.83-3.04-.2-.32a8.19 8.19 0 0 1-1.26-4.36c0-4.54 3.7-8.23 8.24-8.23Zm4.76 11.72c-.08-.13-.29-.21-.61-.37-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.71.16-.21.32-.82 1.04-1 1.25-.18.21-.37.24-.68.08-.32-.16-1.35-.5-2.57-1.58-.95-.85-1.59-1.9-1.78-2.22-.18-.32-.02-.49.14-.65.14-.14.32-.37.47-.55.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.55-.08-.16-.71-1.72-.98-2.35-.26-.62-.52-.53-.71-.54l-.6-.01c-.21 0-.55.08-.84.4-.29.32-1.1 1.08-1.1 2.63 0 1.55 1.13 3.05 1.29 3.26.16.21 2.22 3.39 5.38 4.76.75.32 1.34.52 1.79.66.75.24 1.44.21 1.98.13.6-.09 1.89-.77 2.16-1.52.27-.75.27-1.38.19-1.52Z" />
              </svg>
            </a>
          </div>
          <a href={PHONE_HREF} className="text-right leading-tight">
            <div className="text-base font-semibold whitespace-nowrap hover:text-blue-300 transition-colors">
              {PHONE_DISPLAY}
            </div>
            <div className="text-xs text-gray-400">Ежедневно 9:00 – 21:00</div>
          </a>
        </div>

        {/* Мобильное меню */}
        <div className="lg:hidden relative" ref={mobileMenuRef}>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="px-2 py-2 rounded hover:bg-gray-700 focus:outline-none"
            aria-label="Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {mobileMenuOpen && (
            <div className="absolute right-0 mt-2 w-72 bg-gray-800 rounded-md shadow-lg py-1 z-20 border border-gray-700">
              <Link
                to="/automobiles"
                className="block px-4 py-3 text-gray-200 hover:bg-gray-700 text-sm border-b border-gray-700"
                onClick={() => handleCategorySelect("Легковые автомобили")}
              >
                Легковые автомобили
              </Link>
              <Link
                to="/special-vehicles"
                className="block px-4 py-3 text-gray-200 hover:bg-gray-700 text-sm border-b border-gray-700"
                onClick={() => handleCategorySelect("Спецтехника")}
              >
                Спецтехника
              </Link>
              <Link
                to="/cargo-passenger-vehicles"
                className="block px-4 py-3 text-gray-200 hover:bg-gray-700 text-sm border-b border-gray-700"
                onClick={() => handleCategorySelect("Грузовые и пассажирские автомобили")}
              >
                Грузовые и пассажирские автомобили
              </Link>
              {anchorNav.map((item) => (
                <button
                  key={item.id}
                  onClick={() => goToSection(item.id)}
                  className="block w-full text-left px-4 py-3 text-gray-200 hover:bg-gray-700 text-sm border-b border-gray-700"
                >
                  {item.label}
                </button>
              ))}
              <Link
                to="/contacts"
                className="block px-4 py-3 text-gray-200 hover:bg-gray-700 text-sm border-b border-gray-700"
                onClick={() => setMobileMenuOpen(false)}
              >
                Контакты
              </Link>
              <a
                href={PHONE_HREF}
                className="block px-4 py-3 text-blue-400 hover:bg-gray-700 text-sm font-semibold"
              >
                {PHONE_DISPLAY}
              </a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
