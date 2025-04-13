import React, { useState, useRef, useEffect, TouchEvent } from 'react';
import { getReviews, Review as ReviewItem } from '../services/reviewService';

const ReviewsBlock = () => {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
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

    const fetchReviews = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const fetchedReviews = await getReviews();
        setReviews(fetchedReviews);
      } catch (err: any) {
        setError(err.message || 'Не удалось загрузить отзывы.');
        console.error("Error fetching reviews:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchReviews();
  }, []);

  const handleTouchStart = (e: TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (reviews.length <= 1) return;
    if (touchStart - touchEnd > 50) {
      goToReview(Math.min(activeIndex + 1, reviews.length - 1));
    } else if (touchStart - touchEnd < -50) {
      goToReview(Math.max(activeIndex - 1, 0));
    }
    setTouchStart(0);
    setTouchEnd(0);
  };

  const goToReview = (index: number): void => {
    if (animating || index === activeIndex || index < 0 || index >= reviews.length) return;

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
    goToReview(Math.min(activeIndex + 1, reviews.length - 1));
  };

  const handleFullscreen = (item: ReviewItem) => {
    const elementId = `review-${item.id}`;
    const containerElement = document.getElementById(elementId); // The container div
    const mediaElement = containerElement?.querySelector('img, video') as HTMLElement | null; // Get the actual img or video

    if (mediaElement && document.fullscreenEnabled) {
        if (!document.fullscreenElement) {
            // Request fullscreen on the media element itself
            mediaElement.requestFullscreen().catch(err => {
                alert(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
                // Fallback for images if fullscreen fails
                if (item.type === 'image') {
                    window.open(item.src, '_blank');
                }
            });
        } else {
            document.exitFullscreen();
        }
    } else if (item.type === 'image') {
        // Fallback for images if fullscreen API is not enabled/supported
        window.open(item.src, '_blank');
    }
    // For video, if fullscreen API is not available, rely on native controls
    // which usually have their own fullscreen button.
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
          {isLoading && <div className="text-center text-gray-400 py-10">Загрузка отзывов...</div>}
          {error && <div className="text-center text-red-400 py-10">Ошибка: {error}</div>}
          {!isLoading && !error && reviews.length === 0 && (
            <div className="text-center text-gray-500 py-10">Отзывов пока нет.</div>
          )}

          {!isLoading && !error && reviews.length > 0 && (
            <>
              <div
                ref={carouselRef}
                className="relative overflow-hidden w-full h-64 md:h-96 rounded-lg"
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
              >
                {reviews.map((item, index) => (
                  <div
                    key={item.id}
                    id={`review-${item.id}`}
                    className={`absolute top-0 left-0 w-full h-full flex items-center justify-center
                      transition-transform duration-300 ease-out transform
                      ${activeIndex === index ? 'translate-x-0 z-10 opacity-100' : 'opacity-0'}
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
                        controls // This attribute requests the browser's default video controls
                        className="max-w-full max-h-full object-contain"
                        preload="metadata"
                        // Stop propagation to prevent carousel swipe when interacting with video controls
                        onClick={(e) => e.stopPropagation()}
                        onTouchStart={(e) => e.stopPropagation()} // Also stop touch start propagation
                        onTouchMove={(e) => e.stopPropagation()} // Stop touch move propagation
                        onTouchEnd={(e) => e.stopPropagation()} // Stop touch end propagation
                        // The browser should provide a fullscreen button as part of its native controls
                      >
                        Ваш браузер не поддерживает видео тег.
                      </video>
                    )}
                  </div>
                ))}
              </div>

              {!hasTouchScreen && reviews.length > 1 && (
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
                    disabled={activeIndex === reviews.length - 1 || animating}
                    className={`absolute top-1/2 right-2 md:right-4 transform -translate-y-1/2 z-20
                                bg-gray-800/50 hover:bg-gray-700/70 text-white rounded-full p-2 transition-opacity duration-300
                                disabled:opacity-30 disabled:cursor-not-allowed`}
                    aria-label="Следующий отзыв"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                  </button>
                </>
              )}

              {reviews.length > 1 && (
                <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2 p-2 bg-gray-900/30 rounded-full">
                  {reviews.map((_, index) => (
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
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default ReviewsBlock;