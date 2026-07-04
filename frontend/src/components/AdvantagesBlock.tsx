import { useEffect, useRef, useState } from 'react';

const advantages = [
  {
    title: 'Без посредников',
    description: 'Вся цепочка поставок работает полностью без посредников — вы платите только за автомобиль.',
    delay: 0,
    icon: (
      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: 'Своя экспортная компания в Китае',
    description: 'У нас есть собственная экспортная компания в Китае — закупаем и отгружаем технику напрямую с рынка.',
    delay: 100,
    icon: (
      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9v.01M9 12v.01M9 15v.01M9 18v.01" />
      </svg>
    ),
  },
  {
    title: 'Свои брокеры',
    description: 'Собственные брокеры и полное таможенное оформление в России — без сюрпризов на границе.',
    delay: 200,
    icon: (
      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: 'Услуга «под ключ»',
    description: 'Настоящий сервис «под ключ»: от подбора автомобиля до вручения ключей вам в руки.',
    delay: 300,
    icon: (
      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
      </svg>
    ),
  },
];

const AdvantagesBlock = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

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
      id="advantages"
      className="py-12 sm:py-16 px-4 overflow-hidden scroll-mt-24"
    >
      <div className="container mx-auto max-w-6xl">
        {/* Заголовок */}
        <div
          className={`text-center mb-10 transform transition-all duration-1000 ease-out
          ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-100 mb-4">
            Почему покупают у нас
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Прямые поставки автомобилей и спецтехники без посредников — от подбора до вручения ключей.
          </p>
        </div>

        {/* Главное УТП — выгода 20% */}
        <div
          className={`mb-10 rounded-2xl border border-blue-700/60 bg-gradient-to-r from-blue-900 to-gray-800 p-6 sm:p-10 text-center shadow-2xl transform transition-all duration-1000 ease-out
          ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}
          style={{ transitionDelay: '150ms' }}
        >
          <div className="text-5xl sm:text-6xl font-bold text-white mb-2">
            от 35%
          </div>
          <p className="text-xl sm:text-2xl font-semibold text-blue-100">
            выгоды от рыночной стоимости автомобиля
          </p>
          <p className="text-sm sm:text-base text-blue-200/80 mt-2">
            За счёт прямых поставок и работы без посредников
          </p>
        </div>

        {/* Карточки преимуществ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {advantages.map((advantage) => (
            <div
              key={advantage.title}
              className={`flex items-start gap-4 bg-gray-800 rounded-xl border border-gray-700 p-6 shadow-lg transition-all duration-300 hover:bg-gray-700 hover:border-blue-500 transform
              ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}
              style={{ transitionDelay: `${300 + advantage.delay}ms` }}
            >
              <div className="flex-shrink-0 w-14 h-14 bg-blue-800 rounded-full flex items-center justify-center">
                {advantage.icon}
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-100 mb-1">
                  {advantage.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-400">
                  {advantage.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AdvantagesBlock;
