import { Link } from 'react-router-dom';
import { useRef, useEffect, useState } from 'react';

const CategoryBlock = () => {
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

  const categories = [
    {
      title: 'Легковые автомобили',
      description: 'Автомобили из Китая, Кореи, Японии и Европы',
      image: 'https://carmarket-global.ru/backend-assets/aito-m5.webp',
      link: '/automobiles',
      delay: 0
    },
    {
      title: 'Спецтехника',
      description: 'Строительная и промышленная спецтехника',
      image: 'https://carmarket-global.ru/backend-assets/tracktor.webp',
      link: '/special-vehicles',
      delay: 200
    },
    {
      title: 'Грузовые и пассажирские',
      description: 'Грузовики и автобусы для коммерческих перевозок',
      image: 'https://carmarket-global.ru/backend-assets/ford-transit.webp',
      link: '/cargo-passenger-vehicles',
      delay: 400
    }
  ];

  return (
    <section 
      ref={sectionRef}
      className="py-8 sm:py-12 md:py-16 px-2 sm:px-4 overflow-hidden"
    >
      <div className="container mx-auto max-w-7xl">
        {/* <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-100">Категории</h2> */}
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10">
          {categories.map((category, index) => (
            <Link 
              key={category.title}
              to={category.link} 
              className={`group relative overflow-visible flex flex-col items-center transform transition-all duration-1000 ease-out
              ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'}
              ${index === 2 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
              style={{ transitionDelay: `${200 + category.delay}ms` }}
            >
              <div className="bg-gray-800 rounded-lg p-4 sm:p-6 w-full flex flex-col items-center transition-all duration-300 group-hover:bg-gray-700 border border-gray-700 shadow-xl">
                <div className="w-full h-36 sm:h-40 md:h-48 mb-4 sm:mb-6 overflow-hidden relative -mt-10 sm:-mt-12 md:-mt-16 flex items-center justify-center rounded-lg">
                  <img 
                    src={category.image}
                    alt={category.title}
                    className="w-auto h-auto max-w-full max-h-full object-contain rounded-lg transform transition-transform group-hover:scale-105"
                  />
                </div>
                <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-4 text-gray-200">{category.title}</h3>
                <p className="text-sm sm:text-base text-gray-400 mb-4 sm:mb-6 text-center">{category.description}</p>
                <button 
                  className="bg-blue-800 hover:bg-blue-900 text-white py-1.5 sm:py-2 px-4 sm:px-6 rounded-lg transition-colors duration-300 inline-block text-center font-medium text-sm sm:text-base"
                >
                  Выбрать
                </button>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryBlock;