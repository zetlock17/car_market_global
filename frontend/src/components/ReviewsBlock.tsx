import React, { useState, useRef, useEffect, TouchEvent } from 'react';

type ReviewItem = {
  id: number;
  type: 'image' | 'video';
  src: string;
  alt?: string;
};

const reviewsData: ReviewItem[] = [
  { id: 1, type: 'image', src: '/src/assets/car-background.jpg', alt: 'Отзыв клиента 1' },
  { id: 2, type: 'video', src: '/src/assets/test.mp4' },
];

const ReviewsBlock = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [touchStart, setTouchStart] = useState<number>(0);
  const [touchEnd, setTouchEnd] = useState<number>(0);
  const [animating, setAnimating] = useState<boolean>(false);
  const [hasTouchScreen, setHasTouchScreen] = useState<boolean>(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const detectTouch = () => {
      setHasTouchScreen(
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0
      );
    };
    detectTouch();
  }, []);

  const handleTouchStart = (e: TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStart - touchEnd > 50) {
      goToReview(Math.min(activeIndex + 1, reviewsData.length - 1));
    }

    if (touchStart - touchEnd < -50) { // Shorter swipe threshold
      goToReview(Math.max(activeIndex - 1, 0));
    }
  };

  const goToReview = (index: number): void => {
    if (animating || index === activeIndex) return;

    setAnimating(true);
    setActiveIndex(index);

    setTimeout(() => {
      setAnimating(false);
    }, 300);
  };

  const goToPrevReview = () => {
    goToReview(Math.max(activeIndex - 1, 0));
  };

  const goToNextReview = () => {
    goToReview(Math.min(activeIndex + 1, reviewsData.length - 1));
  };

  const handleFullscreen = (item: ReviewItem) => {
    const element = document.getElementById(`review-${item.id}`);
    if (element && document.fullscreenEnabled) {
        if (!document.fullscreenElement) {
            element.requestFullscreen().catch(err => {
                alert(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
            });
        } else {
            document.exitFullscreen();
        }
    } else {
        if (item.type === 'image') {
            window.open(item.src, '_blank');
        }
    }
  };


  return (
    <section className="py-12 px-4 bg-gray-900">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-5 text-gray-100">
          Отзывы наших клиентов
        </h2>
        <p className="text-gray-300 text-center mb-10 max-w-3xl mx-auto">
          Посмотрите фото и видео от довольных покупателей
        </p>

        <div className="relative">
          <div
            ref={carouselRef}
            className="relative overflow-hidden w-full h-64 md:h-96 rounded-lg" // Set fixed height
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {reviewsData.map((item, index) => (
              <div
                key={item.id}
                id={`review-${item.id}`}
                className={`absolute top-0 left-0 w-full h-full flex items-center justify-center
                  transition-transform duration-300 ease-out transform
                  ${activeIndex === index ? 'translate-x-0 z-10' : ''}
                  ${activeIndex > index ? '-translate-x-full z-0' : ''}
                  ${activeIndex < index ? 'translate-x-full z-0' : ''}
                `}
                style={{ backfaceVisibility: 'hidden' }}
              >
                {item.type === 'image' ? (
                  <img
                    src={item.src}
                    alt={item.alt || `Отзыв ${item.id}`}
                    className="max-w-full max-h-full object-contain cursor-pointer"
                    onClick={() => handleFullscreen(item)}
                    loading="lazy"
                  />
                ) : (
                  <video
                    src={item.src}
                    controls
                    className="max-w-full max-h-full object-contain"
                    preload="metadata"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Ваш браузер не поддерживает видео тег.
                  </video>
                )}
              </div>
            ))}
          </div>

          {!hasTouchScreen && reviewsData.length > 1 && (
            <>
              <button
                onClick={goToPrevReview}
                disabled={activeIndex === 0 || animating}
                className={`absolute top-1/2 left-2 md:left-4 transform -translate-y-1/2 z-20
                            bg-gray-800/50 hover:bg-gray-700/70 text-white rounded-full p-2 transition-opacity duration-300
                            disabled:opacity-30 disabled:cursor-not-allowed`}
                aria-label="Предыдущий отзыв"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
              </button>
              <button
                onClick={goToNextReview}
                disabled={activeIndex === reviewsData.length - 1 || animating}
                className={`absolute top-1/2 right-2 md:right-4 transform -translate-y-1/2 z-20
                            bg-gray-800/50 hover:bg-gray-700/70 text-white rounded-full p-2 transition-opacity duration-300
                            disabled:opacity-30 disabled:cursor-not-allowed`}
                aria-label="Следующий отзыв"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </button>
            </>
          )}

          {reviewsData.length > 1 && (
            <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
              {reviewsData.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToReview(index)}
                  disabled={animating}
                  className={`w-2 h-2 rounded-full transition-all duration-300
                              ${activeIndex === index ? 'bg-blue-500 scale-125' : 'bg-gray-500 hover:bg-gray-400'}`}
                  aria-label={`Перейти к отзыву ${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ReviewsBlock;