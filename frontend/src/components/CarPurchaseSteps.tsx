import { useState, useRef, useEffect, TouchEvent } from 'react';
import CarPurchaseStep1 from './CarPurchaseStep1';
import CarPurchaseStep2 from './CarPurchaseStep2';
import CarPurchaseStep3 from './CarPurchaseStep3';
import CarPurchaseStep4 from './CarPurchaseStep4';
import CarPurchaseStep5 from './CarPurchaseStep5';
import CarPurchaseStep6 from './CarPurchaseStep6';
import CarPurchaseStep7 from './CarPurchaseStep7';

type Step = {
  id: number;
  title: string;
  component: any;
  icon: string;
};

const CarPurchaseSteps = () => {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [touchStart, setTouchStart] = useState<number>(0);
  const [touchEnd, setTouchEnd] = useState<number>(0);
  const [touchStartY, setTouchStartY] = useState<number>(0);
  const [touchEndY, setTouchEndY] = useState<number>(0);
  const [animating, setAnimating] = useState<boolean>(false);
  const [hasTouchScreen, setHasTouchScreen] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [startX, setStartX] = useState<number>(0);
  const [scrollLeft, setScrollLeft] = useState<number>(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const detectTouch = () => {
      setHasTouchScreen(
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0
      );
    };
    
    detectTouch();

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

  const steps: Step[] = [
    {
      id: 1,
      title: 'Анализ рынка',
      component: <CarPurchaseStep1 />,
      icon: '📊'
    },
    {
      id: 2,
      title: 'Договор',
      component: <CarPurchaseStep2 />,
      icon: '🤝'
    },
    {
      id: 3,
      title: 'Предоплата',
      component: <CarPurchaseStep3 />,
      icon: '💰'
    },
    {
      id: 4,
      title: 'Осмотр',
      component: <CarPurchaseStep4 />,
      icon: '👀'
    },
    {
      id: 5,
      title: 'Покупка',
      component: <CarPurchaseStep5 />,
      icon: '🛒'
    },
    {
      id: 6,
      title: 'Таможенное оформление',
      component: <CarPurchaseStep6 />,
      icon: '🛃'
    },
    {
      id: 7,
      title: 'Доставка',
      component: <CarPurchaseStep7 />,
      icon: '🚚'
    }
  ];

  const handleTouchStart = (e: TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
    setTouchStartY(e.targetTouches[0].clientY);
  };

  const handleTouchMove = (e: TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
    setTouchEndY(e.targetTouches[0].clientY);
  };

  const handleTouchEnd = () => {
    const horizontalDistance = touchStart - touchEnd;
    const verticalDistance = touchStartY - touchEndY;
    
    // Определяем, какое движение больше - горизонтальное или вертикальное
    if (Math.abs(horizontalDistance) > Math.abs(verticalDistance)) {
      // Горизонтальный свайп
      if (horizontalDistance > 75) {
        goToStep(Math.min(activeStep + 1, steps.length - 1));
      } else if (horizontalDistance < -75) {
        goToStep(Math.max(activeStep - 1, 0));
      }
    } else {
      // Вертикальный свайп
      if (verticalDistance > 75) {
        // Свайп вверх - предыдущий этап
        goToStep(Math.max(activeStep - 1, 0));
      } else if (verticalDistance < -75) {
        // Свайп вниз - следующий этап
        goToStep(Math.min(activeStep + 1, steps.length - 1));
      }
    }
  };

  const goToStep = (index: number): void => {
    if (animating || index === activeStep) return;

    setAnimating(true);
    setActiveStep(index);
    
    setTimeout(() => {
      setAnimating(false);
    }, 500);
  };

  const goToPrevStep = () => {
    goToStep(Math.max(activeStep - 1, 0));
  };

  const goToNextStep = () => {
    goToStep(Math.min(activeStep + 1, steps.length - 1));
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    const container = scrollContainerRef.current;
    if (!container) return;
    
    setIsDragging(true);
    setStartX(e.pageX - container.offsetLeft);
    setScrollLeft(container.scrollLeft);
    container.style.cursor = 'grabbing';
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    
    e.preventDefault();
    const container = scrollContainerRef.current;
    if (!container) return;
    
    const x = e.pageX - container.offsetLeft;
    const walk = (x - startX) * 2; // Multiply by 2 for faster scrolling
    container.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    const container = scrollContainerRef.current;
    if (container) {
      container.style.cursor = 'grab';
    }
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
    const container = scrollContainerRef.current;
    if (container) {
      container.style.cursor = 'grab';
    }
  };

  return (
    <section 
      ref={sectionRef}
      className="py-12 px-4 bg-gray-900 overflow-hidden"
    >
      <div className="container mx-auto max-w-6xl">
        <h2 
          className={`text-3xl md:text-4xl font-bold text-center mb-5 text-gray-100 transform transition-all duration-1000 ease-out
          ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}
        >
          Процесс покупки автомобиля
        </h2>
        <p 
          className={`text-gray-300 text-center mb-10 max-w-3xl mx-auto transform transition-all duration-1000 delay-300 ease-out
          ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
        >
          Мы сделали процесс покупки автомобиля максимально простым и удобным для вас
        </p>

        <div 
          className={`md:hidden text-center mb-6 transform transition-all duration-700 delay-400 ease-out
          ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
        >
          <p className="text-gray-400 text-sm">
            💡 Свайп или прокрутка для перехода между этапами
          </p>
        </div>

        <div 
          ref={scrollContainerRef}
          className={`hidden md:block mb-8 transform transition-all duration-1000 delay-500 ease-out overflow-x-auto scrollbar-hide select-none
          ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-16 opacity-0'}`}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
          style={{ 
            scrollBehavior: isDragging ? 'auto' : 'smooth',
            cursor: 'grab'
          }}
        >
          <div className="grid grid-cols-7 gap-4 pb-2 min-w-max"
               style={{ gridTemplateColumns: 'repeat(7, minmax(150px, 1fr))' }}
          >
          {steps.map((step, index) => (
            <button
              key={step.id}
              onClick={() => goToStep(index)}
              disabled={animating}
              className={`
                py-4 px-2 flex flex-col items-center justify-center rounded-lg 
                transition-all duration-300 border relative overflow-hidden
                ${activeStep === index 
                  ? 'bg-blue-800 border-blue-600 shadow-lg scale-105' 
                  : 'bg-gray-800 border-gray-700 hover:bg-gray-700'}
              `}
              style={{ 
                transitionDelay: `${500 + index * 100}ms`,
                opacity: isVisible ? 1 : 0,
                transform: isVisible 
                  ? 'translateX(0) translateY(0)' 
                  : `translateX(${index % 2 === 0 ? '-' : ''}20px) translateY(20px)`
              }}
            >
              <div className={`absolute -right-0 -bottom-6 opacity-20 transition-all duration-300 ease-in-out
                ${activeStep === index 
                ? 'opacity-90 scale-110' 
                : 'scale-100'}`}>
                <span className={`font-bold text-[80px] transition-all duration-200
                ${activeStep === index 
                ? 'transform scale-110 text-blue-400'  
                : 'text-white'}`}>
                    {step.id}</span>
              </div>

              <div className='px-7 py-1 flex flex-col items-center justify-center'>
                <span className="text-2xl mb-2 relative z-10">{step.icon}</span>
                <span className={`text-sm font-medium relative z-10 ${activeStep === index ? 'text-white' : 'text-gray-300'}`}>
                    {step.title}
                </span>
              </div>
            </button>
          ))}
          </div>
        </div>

        <div 
          className={`flex justify-center items-center mb-6 md:hidden transform transition-all duration-700 delay-500 ease-out
          ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
        >
          {steps.map((step, index) => (
            <div 
              key={step.id} 
              onClick={() => goToStep(index)}
              className={`w-2 h-2 rounded-full mx-1 transition-all duration-300 cursor-pointer
                ${activeStep === index ? 'bg-blue-500 w-4' : 'bg-gray-600 hover:bg-gray-500'}`}
              style={{ 
                transitionDelay: `${500 + index * 50}ms`,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'scale(1)' : 'scale(0.5)'
              }}
            />
          ))}
        </div>

        <div
          ref={carouselRef}
          className={`relative overflow-hidden w-full rounded-lg shadow-xl transform transition-all duration-1000 delay-700 ease-out
          ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          style={{ minHeight: '350px' }}
        >
          {steps.map((step, index) => (
            <div 
              key={step.id} 
              className={`absolute top-0 left-0 w-full p-6 bg-gray-800 border border-gray-700 rounded-lg
                transition-all duration-200 ease-out
                ${activeStep === index 
                  ? 'opacity-100 translate-x-0 z-10 scale-100' 
                  : activeStep > index 
                    ? 'opacity-0 -translate-x-full z-0 scale-95' 
                    : 'opacity-0 translate-x-full z-0 scale-95'}`}
            >
              <div className="md:hidden mb-4">
                <h3 className="text-xl font-bold text-white flex items-center">
                  <span className="mr-2">{step.icon}</span>
                  {step.title}
                </h3>
              </div>
              <div className="min-h-[300px]">
                {step.component}
              </div>
            </div>
          ))}
        </div>

        {!hasTouchScreen && (
          <div 
            className={`md:hidden flex justify-between mt-6 transform transition-all duration-700 delay-800 ease-out
            ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
          >
            <button
              onClick={goToPrevStep}
              disabled={activeStep === 0 || animating}
              className={`bg-gray-800 hover:bg-gray-700 text-white py-2 px-4 rounded-lg transition-all duration-300
                ${activeStep === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              ← Назад
            </button>
            <div className="text-gray-300">
              {activeStep + 1} / {steps.length}
            </div>
            <button
              onClick={goToNextStep}
              disabled={activeStep === steps.length - 1 || animating}
              className={`bg-blue-800 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-all duration-300
                ${activeStep === steps.length - 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              Вперед →
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default CarPurchaseSteps;