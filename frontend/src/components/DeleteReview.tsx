import React, { useState, useEffect, useCallback } from 'react';
import { getReviews, deleteReview, Review } from '../services/reviewService';

const ITEMS_PER_PAGE = 5;

const DeleteReview = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const fetchReviews = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setCurrentPage(1);
    try {
      const fetchedReviews = await getReviews();
      setReviews(fetchedReviews);
    } catch (err: any) {
      setError(err.message || 'Не удалось загрузить отзывы для удаления.');
      console.error("Error fetching reviews for deletion:", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  const handleDelete = async (reviewId: number) => {
    if (!window.confirm(`Вы уверены, что хотите удалить отзыв ID: ${reviewId}?`)) {
      return;
    }
    setDeletingId(reviewId);
    setError(null);
    try {
      await deleteReview(reviewId);
      const updatedReviews = reviews.filter(review => review.id !== reviewId);
      setReviews(updatedReviews);
      const totalPagesAfterDelete = Math.ceil(updatedReviews.length / ITEMS_PER_PAGE);
      if (currentPage > totalPagesAfterDelete && totalPagesAfterDelete > 0) {
        setCurrentPage(totalPagesAfterDelete);
      } else if (updatedReviews.length === 0) {
        setCurrentPage(1);
      }
    } catch (err: any) {
      setError(err.message || `Не удалось удалить отзыв ID: ${reviewId}.`);
      console.error(`Error deleting review ${reviewId}:`, err);
    } finally {
      setDeletingId(null);
    }
  };

  const totalPages = Math.ceil(reviews.length / ITEMS_PER_PAGE);
  const indexOfLastItem = currentPage * ITEMS_PER_PAGE;
  const indexOfFirstItem = indexOfLastItem - ITEMS_PER_PAGE;
  const currentReviews = reviews.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (pageNumber: number) => {
    if (pageNumber < 1 || pageNumber > totalPages || pageNumber === currentPage) {
      return;
    }
    setCurrentPage(pageNumber);
  };

  return (
    <div className="space-y-4 mt-4 border-t border-gray-700 pt-4">
      {isLoading && <p className="text-gray-400">Загрузка отзывов...</p>}
      {error && (
        <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-2 rounded-lg text-sm">
          Ошибка: {error}
        </div>
      )}
      {!isLoading && !error && reviews.length === 0 && (
        <p className="text-gray-500">Нет отзывов для удаления.</p>
      )}
      {!isLoading && reviews.length > 0 && (
        <ul className="space-y-3">
          {currentReviews.map((review) => (
            <li
              key={review.id}
              className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 bg-gray-700 rounded-lg border border-gray-600"
            >
              <div className="flex items-center space-x-3 mb-2 sm:mb-0">
                {review.type === 'image' ? (
                  <img src={review.src} alt={review.alt || `Review ${review.id}`} className="w-12 h-12 object-cover rounded" />
                ) : (
                  <video src={review.src} className="w-12 h-12 object-cover rounded bg-black" preload="metadata" />
                )}
                <div>
                  <p className="text-sm font-medium text-gray-200">ID: {review.id}</p>
                  <p className="text-xs text-gray-400 truncate max-w-xs" title={review.src}>{review.src.split('/').pop()}</p>
                  {review.alt && <p className="text-xs text-gray-400 italic truncate max-w-xs" title={review.alt}>Alt: {review.alt}</p>}
                </div>
              </div>
              <button
                onClick={() => handleDelete(review.id)}
                disabled={deletingId === review.id}
                className="w-full sm:w-auto bg-red-700 hover:bg-red-600 text-white text-sm font-medium py-1.5 px-3 rounded-md transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-wait"
              >
                {deletingId === review.id ? 'Удаление...' : 'Удалить'}
              </button>
            </li>
          ))}
        </ul>
      )}
      {!isLoading && totalPages > 1 && (
        <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-600">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="bg-gray-600 hover:bg-gray-500 text-white text-sm font-medium py-1.5 px-3 rounded-md transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Назад
          </button>
          <span className="text-sm text-gray-400">
            Страница {currentPage} из {totalPages}
          </span>
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="bg-blue-800 hover:bg-blue-700 text-white text-sm font-medium py-1.5 px-3 rounded-md transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Вперед
          </button>
        </div>
      )}
      <button
        onClick={fetchReviews}
        disabled={isLoading}
        className="mt-4 bg-blue-800 hover:bg-blue-700 text-white text-sm font-medium py-1.5 px-3 rounded-md transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 disabled:opacity-50"
      >
        Обновить список
      </button>
    </div>
  );
};

export default DeleteReview;