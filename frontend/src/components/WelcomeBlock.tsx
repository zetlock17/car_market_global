import { useEffect, useRef, useState } from 'react';
// import carBackground from '../assets/car-background.jpg';

const WelcomeBlock = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const scrollToCallToUs = () => {
    const callToUsElement = document.getElementById('call-to-us');
    if (callToUsElement) {
      callToUsElement.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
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
      className="relative py-16 sm:py-24 min-h-[80vh] flex flex-col justify-center overflow-hidden bg-gray-900 rounded-lg shadow-lg"
      style={{
        backgroundImage: 'linear-gradient(to right, rgba(17, 24, 39, 0.9), rgba(31, 41, 55, 0.3)), url("https://carmarket-global.ru/backend-assets/car-background.jpg")',
        // backgroundImage: `linear-gradient(to right, rgba(17, 24, 39, 0.9), rgba(31, 41, 55, 0.3)), url("${carBackground}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="container mx-auto px-4 max-w-6xl">
        <header className="mb-16 md:mb-20">
          <h1 
            className={`text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-100 mb-4 leading-tight transform transition-all duration-1000 ease-out
            ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-16 opacity-0'}`}
          >
            Авто и спецтехника из Китая, Кореи, Японии и Европы
          </h1>
          <p 
            className={`text-lg sm:text-xl w-full sm:w-1/2 text-gray-300 mb-6 md:mb-8 transform transition-all duration-1000 delay-300 ease-out
            ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-12 opacity-0'}`}
          >
            {/* Немного информации о компании */}
            Мы - команда профессионалов с многолетним опытом в сфере поставок автомобилей и спецтехники. Наша цель - предоставить вам качественный сервис и широкий выбор транспортных средств.
          </p>
          <button 
            onClick={scrollToCallToUs}
            className={`w-full sm:w-auto bg-blue-800 hover:bg-blue-900 text-gray-100 font-medium py-2 sm:py-3 px-6 sm:px-8 rounded-lg transition-all duration-1000 delay-500 ease-out
            ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
          >
            Подобрать автомобиль
          </button>
        </header>
        
        <div className="mt-10 md:mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          <div 
            className={`backdrop-blur-[2px] bg-gray-800/50 p-4 sm:p-6 rounded-lg shadow-md text-center border border-gray-800 transform transition-all duration-1000 ease-out
            ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}
            style={{ transitionDelay: '700ms' }}
          >
            <div className="text-5xl font-bold mb-2">700+</div>
            <p className="text-base sm:text-lg font-semibold text-gray-200">Автомобилей поставлено</p>
            <p className="text-sm text-gray-400 mt-1">За последний год</p>
          </div>
          
          <div 
            className={`backdrop-blur-[2px] bg-gray-800/50 p-4 sm:p-6 rounded-lg shadow-md text-center border border-gray-800 transform transition-all duration-1000 ease-out
            ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}
            style={{ transitionDelay: '900ms' }}
          >
            <div className="text-5xl font-bold mb-2">5+</div>
            <p className="text-base sm:text-lg font-semibold text-gray-200">Лет на рынке</p>
            <p className="text-sm text-gray-400 mt-1">Опыт и надежность</p>
          </div>
          
          <div 
            className={`backdrop-blur-[2px] bg-gray-800/50 p-4 sm:p-6 rounded-lg shadow-md text-center border border-gray-800 transform transition-all duration-1000 ease-out
            ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}
            style={{ transitionDelay: '1100ms' }}
          >
            <div className="text-5xl font-bold mb-2">99%</div>
            <p className="text-base sm:text-lg font-semibold text-gray-200">Довольных клиентов</p>
            <p className="text-sm text-gray-400 mt-1">Положительные отзывы</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WelcomeBlock;
