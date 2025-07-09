import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCars, Car } from '../services/carService';
import CallToUs from './CallToUs';

const AutomobilesPage = () => {
  const [cars, setCars] = useState<Car[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [hoveredCarId, setHoveredCarId] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCars = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const fetchedCars = await getCars('automobile');
        setCars(fetchedCars);
      } catch (err: any) {
        setError(err.message || 'Не удалось загрузить автомобили.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchCars();
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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

  const handleCarClick = (carId: number) => {
    navigate(`/car/${carId}`);
  };

  const handleMouseEnter = (carId: number) => {
    setHoveredCarId(carId);
  };

  const handleMouseLeave = () => {
    setHoveredCarId(null);
  };

  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('ru-RU', { 
      style: 'currency', 
      currency: 'RUB',
      maximumFractionDigits: 0 
    }).format(price);
  };

  const groupCarsByCountry = (cars: Car[]) => {
    const groups: { [key: string]: Car[] } = {
      'Китай': [],
      'Япония': [],
      'Корея': [],
      'Европа': [],
      'Прочие': []
    };

    // Список европейских стран
    const europeanCountries = [
      'Германия', 'Франция', 'Италия', 'Испания', 'Великобритания', 'Нидерланды',
      'Бельгия', 'Швейцария', 'Австрия', 'Швеция', 'Норвегия', 'Дания', 'Финляндия',
      'Польша', 'Чехия', 'Венгрия', 'Словакия', 'Румыния', 'Болгария', 'Хорватия',
      'Словения', 'Сербия', 'Португалия', 'Греция', 'Ирландия', 'Люксембург'
    ];

    cars.forEach(car => {
      const country = car.country?.trim() || '';
      
      if (country === 'Китай' || country === 'Япония' || country === 'Корея') {
        groups[country].push(car);
      } else if (europeanCountries.includes(country)) {
        groups['Европа'].push(car);
      } else if (country) {
        groups['Прочие'].push(car);
      }
    });

    // Удаляем пустые группы
    Object.keys(groups).forEach(key => {
      if (groups[key].length === 0) {
        delete groups[key];
      }
    });

    return groups;
  };

  const groupedCars = groupCarsByCountry(cars);

  return (
    <div className="relative min-h-screen pb-12">
      <div ref={sectionRef} className="relative z-10">
        {/* Header section - modified to align image and text vertically */}
        <div className="py-10 md:py-16 bg-gradient-to-b from-gray-800 to-gray-900 rounded-lg mb-8">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-between">
              {/* Car image - adjusted container */}
              <div className={`w-full md:w-2/5 order-2 md:order-1 flex justify-center items-center mb-8 md:mb-0 transform transition-all duration-1000 ease-out
                ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-16 opacity-0'}`}>
                <img 
                  src="http://car-market-global.ru/backend-assets/aito-m5.webp" 
                  alt="Декоративное изображение автомобиля" 
                  className="object-contain w-64 h-64 md:w-80 md:h-80 rounded-xl transform hover:scale-105 transition-transform duration-700"
                  style={{ filter: 'drop-shadow(0 20px 30px rgba(0, 0, 0, 0.4))' }}
                />
              </div>
              
              {/* Text content - now vertically centered */}
              <div className={`w-full md:w-3/5 order-1 md:order-2 text-center md:text-left flex flex-col justify-center transform transition-all duration-1000 ease-out
                ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-16 opacity-0'}`}>
                <h1 className="text-3xl md:text-5xl font-bold text-gray-100 mb-4" style={{ filter: 'drop-shadow(0 10px 15px rgba(0, 0, 0, 0.3))' }}>
                  Легковые автомобили
                </h1>
                <p className="text-lg text-gray-300 max-w-3xl">
                  Широкий выбор легковых автомобилей из Китая, Кореи, Японии и Европы с доставкой до вашего города
                </p>
              </div>
            </div>
          </div>
        </div>

        {isLoading && (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        )}

        {error && (
          <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg max-w-3xl mx-auto my-8">
            <p>{error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="mt-2 bg-red-700 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm"
            >
              Попробовать снова
            </button>
          </div>
        )}

        {!isLoading && !error && cars.length === 0 && (
          <div className="max-w-4xl mx-auto px-4">
            <div className="text-center py-8 space-y-16">
              <p className="text-xl text-gray-400">Нет автомобилей для отображения, но вы можете оставить заявку!</p>
              
              <CallToUs />
            </div>
          </div>
        )}

        {!isLoading && !error && cars.length > 0 && (
          <div className={`max-w-7xl mx-auto px-4 transform transition-all duration-1000 delay-300 ease-out
            ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'}`}>
            {Object.entries(groupedCars).map(([country, countryCars], countryIndex) => (
              <div key={country} className="mb-12">
                {/* Подзаголовок страны */}
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-gray-100 mb-2 text-center md:text-left">
                    {country}
                  </h2>
                  <div className="w-24 h-1 bg-blue-600 mx-auto md:mx-0 rounded-full"></div>
                </div>
                
                {/* Сетка автомобилей для этой страны */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                  {countryCars.map((car, carIndex) => (
                    <div 
                      key={car.id} 
                      className={`bg-gray-800/90 rounded-xl overflow-hidden border border-gray-700 shadow-xl group
                        hover:shadow-blue-900/20 hover:border-gray-600 cursor-pointer transform 
                        hover:-translate-y-1 hover:transition-transform hover:duration-300 hover:delay-0
                        ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}
                      style={{ 
                        transitionProperty: 'transform, opacity',
                        transitionDuration: '500ms',
                        transitionTimingFunction: 'ease-out',
                        transitionDelay: `${(countryIndex * 100) + (carIndex * 50)}ms` 
                      }}
                      onClick={() => handleCarClick(car.id!)}
                      onMouseEnter={() => handleMouseEnter(car.id!)}
                      onMouseLeave={handleMouseLeave}
                    >
                      <div className="h-56 overflow-hidden relative">
                        {car.photos && car.photos.length > 0 ? (
                          <>
                            {/* Primary photo - shown when not hovered */}
                            <img 
                              src={car.photos.find(p => p.is_primary)?.src || car.photos[0].src} 
                              alt={`${car.brand} ${car.model}`} 
                              className={`w-full h-full object-cover transition-opacity duration-300 delay-0 ${hoveredCarId === car.id && car.photos.length > 1 ? 'opacity-0' : 'opacity-100'}`}
                              loading="lazy"
                            />
                            {/* Secondary photo - shown when hovered */}
                            {car.photos.length > 1 && (
                              <img 
                                src={car.photos.find(p => !p.is_primary)?.src || car.photos[1].src} 
                                alt={`${car.brand} ${car.model} - вид 2`} 
                                className={`w-full h-full object-cover absolute inset-0 transition-opacity duration-300 delay-0 ${hoveredCarId === car.id ? 'opacity-100' : 'opacity-0'}`}
                                loading="lazy"
                              />
                            )}
                          </>
                        ) : (
                          <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                            <span className="text-gray-400">Нет фото</span>
                          </div>
                        )}
                        <div className="absolute top-0 right-0 m-3">
                          <span className="inline-block bg-blue-800 text-xs text-white px-2 py-1 rounded-md font-medium">
                            {car.production_date}
                          </span>
                        </div>
                      </div>
                      
                      <div className="p-5">
                        <h3 className="text-xl font-bold text-white mb-2">{car.brand} {car.model}</h3>
                        
                        <div className="flex justify-between items-baseline mb-4">
                          <div>
                            <p className="text-2xl font-bold text-gray-100">{formatPrice(car.price_rub)}</p>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-3 text-sm mt-3 mb-4">
                          <div className="flex items-center space-x-2">
                            <span className="w-4 h-4 rounded-full bg-gray-700 flex items-center justify-center">
                              <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                            </span>
                            <span className="text-gray-300">{car.engine}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="w-4 h-4 rounded-full bg-gray-700 flex items-center justify-center">
                              <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                            </span>
                            <span className="text-gray-300">{car.transmission}</span>
                          </div>
                          <div className="flex items-center space-x-2 col-span-2">
                            <span className="w-4 h-4 rounded-full bg-gray-700 flex items-center justify-center">
                              <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                            </span>
                            <span className="text-gray-300">{new Intl.NumberFormat('ru-RU').format(car.mileage)} км</span>
                          </div>
                        </div>

                        <button className="w-full bg-blue-800 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg transition-colors duration-300 flex items-center justify-center">
                          <span>Подробнее</span>
                          <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AutomobilesPage;
