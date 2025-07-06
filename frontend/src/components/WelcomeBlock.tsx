import { useEffect, useRef, useState } from 'react';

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
        backgroundImage: 'linear-gradient(to right, rgba(17, 24, 39, 0.9), rgba(31, 41, 55, 0.3)), url("/src/assets/car-background.jpg")',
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
            className={`text-lg sm:text-xl text-gray-300 mb-6 md:mb-8 transform transition-all duration-1000 delay-300 ease-out
            ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-12 opacity-0'}`}
          >
            Немного информации о компании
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
          {[0, 1, 2].map((index) => (
            <div 
              key={index}
              className={`bg-gray-800 bg-opacity-75 p-4 sm:p-6 rounded-lg shadow-md text-center border border-gray-800 transform transition-all duration-1000 ease-out
              ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}
              style={{ transitionDelay: `${700 + index * 200}ms` }}
            >
              <p className="text-base sm:text-lg font-semibold text-gray-200">Факты и статистика</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WelcomeBlock;
