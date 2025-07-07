import { useState, useEffect, useRef, TouchEvent } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getCar, Car } from '../services/carService';
import CallToUs from './CallToUs';

const CarPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [car, setCar] = useState<Car | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState<number>(0);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);
  const [isCallToUsModalOpen, setIsCallToUsModalOpen] = useState<boolean>(false);
  const mainPhotoRef = useRef<HTMLImageElement>(null);
  
  // Touch swipe state
  const [touchStart, setTouchStart] = useState<number>(0);
  const [touchEnd, setTouchEnd] = useState<number>(0);
  const [isSwiping, setIsSwiping] = useState<boolean>(false);

  useEffect(() => {
    const fetchCarData = async () => {
      if (!id) return;
      
      setIsLoading(true);
      setError(null);
      
      try {
        const carId = parseInt(id);
        const carData = await getCar(carId);
        setCar(carData);
      } catch (err: any) {
        setError(err.message || 'Не удалось загрузить информацию об автомобиле');
        console.error('Error fetching car:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCarData();
  }, [id]);

  const handleGoBack = () => {
    navigate(-1);
  };

  const handleThumbnailClick = (index: number) => {
    setActivePhotoIndex(index);
  };

  const handleToggleZoom = () => {
    if (!isSwiping) {
      setIsZoomed(!isZoomed);
    }
  };

  // Navigation functions for photo gallery
  const goToNextPhoto = () => {
    if (!car || !car.photos || car.photos.length <= 1) return;
    setActivePhotoIndex(prevIndex => 
      prevIndex === car.photos.length - 1 ? 0 : prevIndex + 1
    );
  };

  const goToPrevPhoto = () => {
    if (!car || !car.photos || car.photos.length <= 1) return;
    setActivePhotoIndex(prevIndex => 
      prevIndex === 0 ? car.photos.length - 1 : prevIndex - 1
    );
  };

  // Touch handlers for swipe functionality
  const handleTouchStart = (e: TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
    setIsSwiping(false);
  };

  const handleTouchMove = (e: TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
    setIsSwiping(true);
  };

  const handleTouchEnd = () => {
    if (!isSwiping) return;
    
    const minSwipeDistance = 50;
    if (touchStart - touchEnd > minSwipeDistance) {
      // Swiped left, go to next photo
      goToNextPhoto();
    } else if (touchEnd - touchStart > minSwipeDistance) {
      // Swiped right, go to previous photo
      goToPrevPhoto();
    }
    
    setIsSwiping(false);
  };

  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('ru-RU', { 
      style: 'currency', 
      currency: 'RUB',
      maximumFractionDigits: 0 
    }).format(price);
  };

  const getCurrencySymbol = (currency: string | null | undefined): string => {
    if (!currency) return '';
    
    switch(currency) {
      case 'yuan': return '¥';
      case 'yen': return '¥';
      case 'won': return '₩';
      case 'dollar': return '$';
      case 'euro': return '€';
      default: return '';
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg">
          <p className="font-medium">Ошибка: {error}</p>
          <div className="mt-4 flex space-x-4">
            <button 
              onClick={handleGoBack} 
              className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-md"
            >
              Вернуться назад
            </button>
            <button 
              onClick={() => window.location.reload()}
              className="bg-blue-700 hover:bg-blue-600 text-white px-4 py-2 rounded-md"
            >
              Попробовать снова
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!car) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="bg-yellow-900/50 border border-yellow-700 text-yellow-300 px-4 py-3 rounded-lg">
          <p>Информация об автомобиле не найдена</p>
          <button 
            onClick={handleGoBack} 
            className="mt-4 bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-md"
          >
            Вернуться назад
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Back Button */}
      <button 
        onClick={handleGoBack}
        className="mb-6 flex items-center text-gray-400 hover:text-gray-200 transition-colors"
      >
        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Вернуться к списку
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Photo Gallery Section */}
        <div className="space-y-4">
          <div 
            className={`bg-gray-800 rounded-lg overflow-hidden relative ${isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}
            style={{ height: '400px' }}
            onClick={handleToggleZoom}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {car.photos && car.photos.length > 0 ? (
              <>
                <img 
                  ref={mainPhotoRef}
                  src={car.photos[activePhotoIndex].src} 
                  alt={`${car.brand} ${car.model}`} 
                  className={`w-full h-full transition-all duration-300 ${
                    isZoomed ? 'object-contain transform scale-150' : 'object-contain'
                  }`}
                />
                
                {/* Navigation buttons */}
                {car.photos.length > 1 && !isZoomed && (
                  <>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        goToPrevPhoto();
                      }} 
                      className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-all duration-200 focus:outline-none"
                      aria-label="Предыдущее фото"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        goToNextPhoto();
                      }} 
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-all duration-200 focus:outline-none"
                      aria-label="Следующее фото"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </>
                )}
                
                {/* Photo counter */}
                {car.photos.length > 1 && (
                  <div className="absolute bottom-2 right-2 bg-black/70 text-white text-sm px-2 py-1 rounded">
                    {activePhotoIndex + 1} / {car.photos.length}
                  </div>
                )}
              </>
            ) : (
              <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                <span className="text-gray-400">Нет фото</span>
              </div>
            )}
          </div>

          {/* Thumbnails */}
          {car.photos && car.photos.length > 1 && (
            <div className="grid grid-cols-5 gap-2">
              {car.photos.map((photo, index) => (
                <div 
                  key={index}
                  onClick={() => handleThumbnailClick(index)}
                  className={`h-20 bg-gray-800 rounded-md overflow-hidden cursor-pointer ${
                    activePhotoIndex === index ? 'ring-2 ring-blue-500' : ''
                  }`}
                >
                  <img 
                    src={photo.src} 
                    alt={`Фото ${index + 1}`} 
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Car Details Section */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-white">{car.brand} {car.model}</h1>
            <div className="mt-2 flex flex-wrap gap-2">
              {/* <span className="bg-blue-900/60 text-white text-sm px-3 py-1 rounded-full">
                {getCarTypeLabel(car.car_type)}
              </span> */}
              <span className="bg-blue-900/60 text-gray-200 text-sm px-3 py-1 rounded-full">
                {car.production_date}
              </span>
            </div>
          </div>

          {/* Price Information */}
          <div className="bg-gray-800 rounded-lg p-4">
            <div className="text-2xl font-bold text-white mb-2">
              {formatPrice(car.price_rub)}
            </div>
            {car.price_foreign && car.currency && (
              <div className="text-gray-400">
                {getCurrencySymbol(car.currency)}{car.price_foreign.toLocaleString()} {car.currency}
                {car.exchange_rate && (
                  <span className="text-sm ml-2">
                    (курс: {car.exchange_rate})
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Car Specifications */}
          <div className="bg-gray-800 rounded-lg p-4">
            <h2 className="text-xl font-semibold text-white mb-4">Характеристики</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start">
                <div className="w-8 h-8 bg-blue-900/50 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                  <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Двигатель</p>
                  <p className="text-white">{car.engine}</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-8 h-8 bg-blue-900/50 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                  <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Коробка передач</p>
                  <p className="text-white">{car.transmission}</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-8 h-8 bg-blue-900/50 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                  <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Пробег</p>
                  <p className="text-white">{car.mileage.toLocaleString()} км</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-8 h-8 bg-blue-900/50 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                  <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Год выпуска</p>
                  <p className="text-white">{car.production_date}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          {car.description && (
            <div className="bg-gray-800 rounded-lg p-4">
              <h2 className="text-xl font-semibold text-white mb-2">Описание</h2>
              <p className="text-gray-300 whitespace-pre-wrap">{car.description}</p>
            </div>
          )}

          {/* Contact Information */}
          <div className="bg-blue-900/30 rounded-lg p-4 border border-blue-900/50">
            <h2 className="text-xl font-semibold text-white mb-4">Заинтересовал автомобиль?</h2>
            <p className="text-gray-300 mb-4">Свяжитесь с нами для получения дополнительной информации и покупки</p>
            <div className="flex flex-wrap gap-3">
              <button 
                onClick={() => setIsCallToUsModalOpen(true)}
                className="bg-blue-800 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Связаться с нами
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal for CallToUs */}
      {isCallToUsModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="relative max-w-lg w-full">
            <button 
              onClick={() => setIsCallToUsModalOpen(false)}
              className="absolute top-2 right-2 z-10 bg-gray-800 hover:bg-gray-700 text-white rounded-full p-2 transition-colors"
              aria-label="Закрыть"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <CallToUs />
          </div>
        </div>
      )}
    </div>
  );
};

export default CarPage;