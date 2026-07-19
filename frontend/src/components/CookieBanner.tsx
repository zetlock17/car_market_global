import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const STORAGE_KEY = 'cookie-consent';

const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) {
        setIsVisible(true);
      }
    } catch {
      setIsVisible(true);
    }
  }, []);

  const accept = () => {
    try {
      localStorage.setItem(STORAGE_KEY, 'accepted');
    } catch {
      /* localStorage может быть недоступен */
    }
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 px-4 pb-4 sm:px-6">
      <div className="container mx-auto max-w-4xl">
        <div className="flex flex-col gap-4 rounded-2xl border border-gray-700 bg-gray-900/95 p-5 shadow-2xl backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-gray-300 leading-snug">
            Мы используем файлы cookie, чтобы улучшить работу сайта. Продолжая пользоваться сайтом, вы соглашаетесь с{' '}
            <Link
              to="/privacy"
              className="text-blue-400 underline hover:text-blue-300"
            >
              политикой конфиденциальности
            </Link>
            .
          </p>
          <button
            type="button"
            onClick={accept}
            className="shrink-0 rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white shadow-lg transition-colors hover:bg-blue-800"
          >
            Принять
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;
