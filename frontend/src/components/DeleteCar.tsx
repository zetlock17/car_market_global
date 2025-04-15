import React, { useState, useEffect, useCallback } from 'react';
import { getCars, deleteCar, Car } from '../services/carService';

const ITEMS_PER_PAGE = 5;

const DeleteCar = () => {
  const [cars, setCars] = useState<Car[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const fetchCars = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setCurrentPage(1);
    try {
      const fetchedCars = await getCars();
      setCars(fetchedCars);
    } catch (err: any) {
      setError(err.message || 'Не удалось загрузить автомобили для удаления.');
      console.error("Error fetching cars for deletion:", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCars();
  }, [fetchCars]);

  const handleDelete = async (carId: number) => {
    if (!window.confirm(`Вы уверены, что хотите удалить автомобиль ID: ${carId}?`)) {
      return;
    }
    setDeletingId(carId);
    setError(null);
    try {
      await deleteCar(carId);
      const updatedCars = cars.filter(car => car.id !== carId);
      setCars(updatedCars);
      const totalPagesAfterDelete = Math.ceil(updatedCars.length / ITEMS_PER_PAGE);
      if (currentPage > totalPagesAfterDelete && totalPagesAfterDelete > 0) {
        setCurrentPage(totalPagesAfterDelete);
      } else if (updatedCars.length === 0) {
        setCurrentPage(1);
      }
    } catch (err: any) {
      setError(err.message || `Не удалось удалить автомобиль ID: ${carId}.`);
      console.error(`Error deleting car ${carId}:`, err);
    } finally {
      setDeletingId(null);
    }
  };

  const totalPages = Math.ceil(cars.length / ITEMS_PER_PAGE);
  const indexOfLastItem = currentPage * ITEMS_PER_PAGE;
  const indexOfFirstItem = indexOfLastItem - ITEMS_PER_PAGE;
  const currentCars = cars.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (pageNumber: number) => {
    if (pageNumber < 1 || pageNumber > totalPages || pageNumber === currentPage) {
      return;
    }
    setCurrentPage(pageNumber);
  };

  // Helper function to format price
  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('ru-RU', { 
      style: 'currency', 
      currency: 'RUB',
      maximumFractionDigits: 0 
    }).format(price);
  };

  return (
    <div className="space-y-4 mt-4 border-t border-gray-700 pt-4">
      {isLoading && <p className="text-gray-400">Загрузка автомобилей...</p>}
      {error && (
        <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-2 rounded-lg text-sm">
          Ошибка: {error}
        </div>
      )}
      {!isLoading && !error && cars.length === 0 && (
        <p className="text-gray-500">Нет автомобилей для удаления.</p>
      )}
      {!isLoading && cars.length > 0 && (
        <ul className="space-y-3">
          {currentCars.map((car) => (
            <li
              key={car.id}
              className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 bg-gray-700 rounded-lg border border-gray-600 gap-3"
            >
              <div className="flex items-center space-x-3 mb-2 sm:mb-0">
                {car.photos && car.photos.length > 0 ? (
                  <img 
                    src={car.photos.find(p => p.is_primary)?.src || car.photos[0].src} 
                    alt={`${car.brand} ${car.model}`} 
                    className="w-16 h-12 object-cover rounded"
                  />
                ) : (
                  <div className="w-16 h-12 bg-gray-600 flex items-center justify-center rounded">
                    <span className="text-xs text-gray-400">Нет фото</span>
                  </div>
                )}
                <div>
                  <p className="text-sm font-medium text-gray-200">ID: {car.id}</p>
                  <p className="text-base font-medium text-white">{car.brand} {car.model}</p>
                  <div className="flex flex-wrap gap-2 mt-1">
                    <span className="text-xs bg-gray-600 px-2 py-0.5 rounded">{car.production_date}</span>
                    <span className="text-xs bg-blue-900/60 px-2 py-0.5 rounded">{formatPrice(car.price_rub)}</span>
                    <span className="text-xs bg-gray-600 px-2 py-0.5 rounded">{
                      car.car_type === 'automobile' ? 'Легковая' : 
                      car.car_type === 'special' ? 'Спецтехника' : 'Грузопассажирская'
                    }</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => handleDelete(car.id!)}
                disabled={deletingId === car.id}
                className="w-full sm:w-auto bg-red-700 hover:bg-red-600 text-white text-sm font-medium py-1.5 px-3 rounded-md transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-wait"
              >
                {deletingId === car.id ? 'Удаление...' : 'Удалить'}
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
        onClick={fetchCars}
        disabled={isLoading}
        className="mt-4 bg-blue-800 hover:bg-blue-700 text-white text-sm font-medium py-1.5 px-3 rounded-md transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 disabled:opacity-50"
      >
        Обновить список
      </button>
    </div>
  );
};

export default DeleteCar;