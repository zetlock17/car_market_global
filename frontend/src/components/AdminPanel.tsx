import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import AddReview from './AddReview';
import DeleteReview from './DeleteReview';
import AddCar from './AddCar';
import DeleteCar from './DeleteCar';
import CallbackList from './CallbackList';

const AdminPanel = () => {
  const navigate = useNavigate();

  const [isAddReviewVisible, setIsAddReviewVisible] = useState<boolean>(false);
  const [isDeleteReviewVisible, setIsDeleteReviewVisible] = useState<boolean>(false);
  const [isAddCarVisible, setIsAddCarVisible] = useState<boolean>(false);
  const [isDeleteCarVisible, setIsDeleteCarVisible] = useState<boolean>(false);
  const [isCallbackListVisible, setIsCallbackListVisible] = useState<boolean>(false);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    console.log('Logged out, token removed.');
    navigate('/login');
  };

  return (
    <section className="py-12 px-4 flex flex-col items-center">
      <div className="w-full max-w-4xl bg-gray-800 rounded-lg border border-gray-700 shadow-lg p-6 md:p-8">
        <div className="flex justify-between items-center mb-6 border-b border-gray-700 pb-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-100">
            Панель администратора
          </h2>
          <button
            onClick={handleLogout}
            className="bg-red-700 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50"
          >
            Выйти
          </button>
        </div>

        <div className="mb-8">
          <h3
            className="text-xl font-semibold text-gray-200 mb-4 cursor-pointer hover:text-blue-400 transition-colors flex justify-between items-center"
            onClick={() => setIsCallbackListVisible(!isCallbackListVisible)}
          >
            <span>Заявки на обратную связь</span>
            <span>{isCallbackListVisible ? '▲' : '▼'}</span>
          </h3>
          {isCallbackListVisible && <CallbackList />}
        </div>

        <div className="mb-8">
          <h3
            className="text-xl font-semibold text-gray-200 mb-4 cursor-pointer hover:text-blue-400 transition-colors flex justify-between items-center"
            onClick={() => setIsAddCarVisible(!isAddCarVisible)}
          >
            <span>Добавить автомобиль</span>
            <span>{isAddCarVisible ? '▲' : '▼'}</span>
          </h3>
          {isAddCarVisible && <AddCar />}
        </div>

        <div className="mb-8">
          <h3
            className="text-xl font-semibold text-gray-200 mb-4 cursor-pointer hover:text-blue-400 transition-colors flex justify-between items-center"
            onClick={() => setIsDeleteCarVisible(!isDeleteCarVisible)}
          >
            <span>Удалить автомобиль</span>
            <span>{isDeleteCarVisible ? '▲' : '▼'}</span>
          </h3>
          {isDeleteCarVisible && <DeleteCar />}
        </div>

        <div className="mb-8">
          <h3
            className="text-xl font-semibold text-gray-200 mb-4 cursor-pointer hover:text-blue-400 transition-colors flex justify-between items-center"
            onClick={() => setIsAddReviewVisible(!isAddReviewVisible)}
          >
            <span>Добавить отзыв</span>
            <span>{isAddReviewVisible ? '▲' : '▼'}</span>
          </h3>
          {isAddReviewVisible && <AddReview />}
        </div>

        <div className="mb-8">
          <h3
            className="text-xl font-semibold text-gray-200 mb-4 cursor-pointer hover:text-blue-400 transition-colors flex justify-between items-center"
            onClick={() => setIsDeleteReviewVisible(!isDeleteReviewVisible)}
          >
            <span>Удалить отзыв</span>
            <span>{isDeleteReviewVisible ? '▲' : '▼'}</span> 
          </h3>
          {isDeleteReviewVisible && <DeleteReview />}
        </div>

      </div>
    </section>
  );
};

export default AdminPanel;