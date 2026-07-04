import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/logo.jpg'

const Footer = () => {
  const [isVisible, setIsVisible] = useState(false);
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <footer
      ref={footerRef}
      className="pt-8 border-t border-gray-700 bg-gray-800 text-gray-400 py-8 w-full overflow-hidden"
    >
      <div
        className={`container mx-auto max-w-6xl px-4 transform transition-all duration-1000 ease-out
        ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8">
          {/* Контакты / соцсети */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <img
                src={logo}
                alt="Car Market Global"
                className="w-11 h-11 rounded-lg object-cover"
              />
              <h4 className="text-gray-200 font-semibold">Car Market Global</h4>
            </div>
            <p className="text-sm mb-3">г. Владивосток, ул. Маковского, 48а</p>
            <div className="flex flex-wrap gap-4 text-sm">
              <a
                href="https://t.me/car_market_global"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 transition-colors"
              >
                Telegram
              </a>
              <a
                href="https://www.instagram.com/carmarket_global_125?igsh=MTB4bmFueHlsMnhzbw%3D%3D&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 transition-colors"
              >
                Instagram
              </a>
            </div>
          </div>

          {/* Реквизиты */}
          <div className="sm:text-right">
            <h4 className="text-gray-200 font-semibold mb-3">Реквизиты</h4>
            <ul className="text-sm space-y-1 leading-relaxed">
              <li>ИП Демишев Андрей Олегович</li>
              <li>ИНН: 253912617308</li>
              <li>ОГРН: 326253600048319</li>
              <li>Банк: АО «ТБанк»</li>
              <li>127287, г. Москва, ул. Хуторская 2-я, д. 38А</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-6 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-sm">
          <p>© {new Date().getFullYear()} Car Market Global. Все права защищены.</p>
          <Link to="/privacy" className="text-blue-400 hover:text-blue-300 transition-colors">
            Политика конфиденциальности
          </Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer
