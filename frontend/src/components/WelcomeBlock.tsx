import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { createCallback } from '../services/callbackService';
import heroCar from '../assets/lexus.png';

const features = [
  {
    label: 'Работаем по договору и официально',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    ),
  },
  {
    label: 'Оплата напрямую на ваше имя',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
    ),
  },
  {
    label: 'Проверяем авто перед покупкой',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    ),
  },
  {
    label: 'Полное сопровождение под ключ',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
    ),
  },
];

const WelcomeBlock = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [phone, setPhone] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const sectionRef = useRef<HTMLElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim() || !agreed) return;
    setIsSubmitting(true);
    setStatus('idle');
    setErrorMessage('');
    try {
      await createCallback({
        name: 'Быстрый расчёт (главная)',
        contact_method: 'phone',
        phone: phone.trim(),
      });
      setStatus('success');
      setPhone('');
    } catch (error) {
      setStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Произошла ошибка при отправке');
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    setIsVisible(true);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gray-900 rounded-lg shadow-lg"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(10, 15, 28, 0.96) 0%, rgba(15, 23, 42, 0.85) 45%, rgba(15, 23, 42, 0.45) 100%), url("https://carmarket-global.ru/backend-assets/car-background.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-8 items-center">
          {/* Левая колонка */}
          <div>
            <h1
              className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-100 mb-4 leading-tight transform transition-all duration-1000 ease-out
              ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-16 opacity-0'}`}
            >
              Привезём автомобиль из Китая, Кореи или Японии
              <span className="block text-blue-400 mt-2">
                за 15–30 дней с экономией до 35%
              </span>
            </h1>

            {/* Преимущества-иконки */}
            <div
              className={`grid grid-cols-2 gap-x-5 gap-y-3 mb-8 max-w-xl transform transition-all duration-1000 delay-300 ease-out
              ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-12 opacity-0'}`}
            >
              {features.map((f) => (
                <div key={f.label} className="flex items-center gap-2.5">
                  <span className="flex-shrink-0 flex items-center justify-center w-9 h-9 rounded-lg bg-blue-800/60 border border-blue-700/50">
                    <svg className="w-5 h-5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      {f.icon}
                    </svg>
                  </span>
                  <span className="text-xs sm:text-sm text-gray-200 leading-snug">{f.label}</span>
                </div>
              ))}
            </div>

            {/* Форма быстрого расчёта */}
            <div
              className={`bg-gray-900/70 backdrop-blur-sm border border-gray-700 rounded-2xl p-5 sm:p-6 max-w-xl shadow-2xl transform transition-all duration-1000 delay-500 ease-out
              ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
            >
              <h2 className="text-lg sm:text-xl font-bold text-white mb-1">
                Бесплатный расчёт стоимости автомобиля
              </h2>
              <p className="text-sm text-gray-400 mb-4">
                Подберём лучший вариант под ваш бюджет и рассчитаем точную стоимость с доставкой.
              </p>

              {status === 'success' ? (
                <div className="p-3 bg-green-900/60 border border-green-700 rounded-lg text-green-300 text-sm text-center font-medium">
                  ✓ Спасибо! Мы свяжемся с вами в ближайшее время.
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="tel"
                      name="phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      placeholder="Ваш телефон"
                      className="flex-1 px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                    <button
                      type="submit"
                      disabled={isSubmitting || !agreed}
                      className={`px-6 py-3 rounded-lg font-semibold whitespace-nowrap transition-all ${
                        isSubmitting || !agreed
                          ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                          : 'bg-blue-700 hover:bg-blue-800 text-white shadow-lg'
                      }`}
                    >
                      {isSubmitting ? 'Отправляем…' : 'Получить расчёт'}
                    </button>
                  </div>

                  <label className="flex items-start gap-2 text-xs text-gray-400 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      required
                      className="mt-0.5 h-4 w-4 shrink-0 accent-blue-600 cursor-pointer"
                    />
                    <span>
                      Я согласен с{' '}
                      <Link
                        to="/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:text-blue-300 underline"
                      >
                        политикой конфиденциальности
                      </Link>{' '}
                      и даю согласие на обработку персональных данных
                    </span>
                  </label>
                </form>
              )}

              {status === 'error' && (
                <p className="mt-3 text-sm text-red-400 text-center">✗ {errorMessage}</p>
              )}
            </div>

            {/* Статистика + Telegram */}
            <div
              className={`flex flex-wrap items-center gap-x-8 gap-y-3 mt-6 transform transition-all duration-1000 delay-700 ease-out
              ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
            >
              <div>
                <div className="text-3xl font-bold text-white leading-none">700+</div>
                <div className="text-sm text-gray-400 mt-1">автомобилей поставлено за год</div>
              </div>
              <a
                href="https://t.me/car_market_global"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium transition-colors"
              >
                Смотреть в Telegram
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21.94 4.72 18.9 19.06c-.23 1.02-.84 1.27-1.7.79l-4.7-3.46-2.27 2.18c-.25.25-.46.46-.95.46l.34-4.78 8.7-7.86c.38-.34-.08-.53-.59-.19L6.7 13.02l-4.64-1.45c-1.01-.32-1.03-1.01.21-1.5l18.14-6.99c.84-.31 1.57.2 1.3 1.64Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Правая колонка — авто */}
          <div className="relative hidden lg:block">
            <img
              src={heroCar}
              alt="Автомобиль под заказ"
              className={`w-full h-auto object-contain drop-shadow-2xl -scale-x-100 transform transition-all duration-1000 delay-300 ease-out
              ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-16 opacity-0'}`}
            />
            <div
              className={`absolute bottom-2 right-2 flex items-center gap-2.5 bg-gray-900/85 backdrop-blur-sm border border-gray-700 rounded-xl px-4 py-3 shadow-xl max-w-[16rem] transform transition-all duration-1000 delay-700 ease-out
              ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
            >
              <svg className="w-8 h-8 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
              <span className="text-sm font-medium text-gray-100 leading-snug">
                Гарантия юридической чистоты и безопасности сделки
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WelcomeBlock;
