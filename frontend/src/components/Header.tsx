import { Link, useLocation } from "react-router-dom";
import { useState, useRef, useEffect } from "react";

type CategoryName = "Каталог" | "Легковые автомобили" | "Спецтехника" | "Грузовые и пассажирские автомобили";
type CatalogRoute = "/automobiles" | "/special-vehicles" | "/cargo-passenger-vehicles";

const Header = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [selectedCategory, setSelectedCategory] = useState<CategoryName>("Каталог");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  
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
      setSelectedCategory("Каталог");
    }
  }, [location.pathname]);

  const handleCategorySelect = (category: CategoryName): void => {
    setSelectedCategory(category);
    setIsOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-gray-900/70 backdrop-blur-lg text-white p-2 md:p-3 flex flex-row justify-between items-center">
      <Link to="/" className="text-xl md:text-2xl font-semibold">Car market global</Link>
      
      <div className="md:hidden relative" ref={mobileMenuRef}>
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="px-3 py-2 rounded hover:bg-gray-700 focus:outline-none"
          aria-label="Menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        
        {mobileMenuOpen && (
          <div className="absolute right-0 mt-2 w-64 bg-gray-800 rounded-md shadow-lg py-1 z-20 border border-gray-700">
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
            <Link 
              to="/contacts" 
              className="block px-4 py-3 text-gray-200 hover:bg-gray-700 text-sm border-t border-gray-700"
              onClick={() => setMobileMenuOpen(false)}
            >
              Контакты
            </Link>
          </div>
        )}
      </div>
      
      <div className="hidden md:flex items-center gap-4">
        <div className="relative" ref={dropdownRef}>
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="px-4 py-2 bg-gray-700 rounded hover:bg-gray-600 focus:outline-none flex justify-between items-center"
          >
            <span>{selectedCategory}</span>
            <span className="ml-2 text-sm">▼</span>
          </button>
          
          {isOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-gray-800 rounded-md shadow-lg py-1 z-10 border border-gray-700">
              <Link 
                to="/automobiles" 
                className="block px-4 py-3 sm:py-2 text-gray-200 hover:bg-gray-700 text-sm sm:text-base"
                onClick={() => handleCategorySelect("Легковые автомобили")}
              >
                  Легковые автомобили
              </Link>
              <Link 
                to="/special-vehicles" 
                className="block px-4 py-3 sm:py-2 text-gray-200 hover:bg-gray-700 text-sm sm:text-base"
                onClick={() => handleCategorySelect("Спецтехника")}
              >
                  Спецтехника
              </Link>
              <Link 
                to="/cargo-passenger-vehicles" 
                className="block px-4 py-3 sm:py-2 text-gray-200 hover:bg-gray-700 text-sm sm:text-base"
                onClick={() => handleCategorySelect("Грузовые и пассажирские автомобили")}
              >
                  Грузовые и пассажирские автомобили
              </Link>
            </div>
          )}
        </div>
        
        <Link to="/contacts" className="text-lg font-semibold hover:text-gray-300 transition-colors">Контакты</Link>
      </div>
    </header>
  );
}

export default Header;