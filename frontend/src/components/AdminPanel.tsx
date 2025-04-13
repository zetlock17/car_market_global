import React, { useState, FormEvent, ChangeEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { addReview } from '../services/reviewService';

const AdminPanel = () => {
  const navigate = useNavigate();
  const [reviewType, setReviewType] = useState<'image' | 'video'>('image');
  const [reviewFile, setReviewFile] = useState<File | null>(null);
  const [altText, setAltText] = useState<string>('');
  const [uploading, setUploading] = useState<boolean>(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadSuccess, setUploadSuccess] = useState<string | null>(null);
  const [isAddReviewVisible, setIsAddReviewVisible] = useState<boolean>(false); // State for form visibility

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    console.log('Logged out, token removed.');
    navigate('/login');
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setReviewFile(e.target.files[0]);
      const fileType = e.target.files[0].type.split('/')[0];
      if (fileType === 'image' || fileType === 'video') {
        setReviewType(fileType);
      }
    } else {
      setReviewFile(null);
    }
  };

  const handleReviewSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!reviewFile) {
      setUploadError('Пожалуйста, выберите файл для загрузки.');
      return;
    }

    setUploading(true);
    setUploadError(null);
    setUploadSuccess(null);

    const formData = new FormData();
    formData.append('file', reviewFile);
    formData.append('review_type', reviewType);
    if (altText) {
      formData.append('alt_text', altText);
    }

    try {
      const addedReview = await addReview(formData);
      setUploadSuccess(`Отзыв (ID: ${addedReview.id}) успешно добавлен!`);
      // Clear form
      setReviewFile(null);
      setAltText('');
      setReviewType('image');
      // Optionally: refresh a list of reviews displayed on this page
      const fileInput = document.getElementById('reviewFile') as HTMLInputElement;
      if (fileInput) fileInput.value = ''; // Reset file input
    } catch (err: any) {
      setUploadError(err.message || 'Не удалось загрузить отзыв.');
      console.error('Review upload error:', err);
    } finally {
      setUploading(false);
    }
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

        {/* Section for Adding Reviews */}
        <div className="mb-8">
          <h3
            className="text-xl font-semibold text-gray-200 mb-4 cursor-pointer hover:text-blue-400 transition-colors"
            onClick={() => setIsAddReviewVisible(!isAddReviewVisible)} // Toggle visibility on click
          >
            Добавить новый отзыв {isAddReviewVisible ? '▲' : '▼'} {/* Add indicator */}
          </h3>
          {isAddReviewVisible && ( // Conditionally render the form
            <form onSubmit={handleReviewSubmit} className="space-y-4 mt-4 border-t border-gray-700 pt-4">
              <div>
                <label htmlFor="reviewFile" className="block mb-2 text-sm font-medium text-gray-300">
                  Файл отзыва (фото или видео)
                </label>
                <input
                  type="file"
                  id="reviewFile"
                  name="reviewFile"
                  accept="image/*,video/*"
                  onChange={handleFileChange}
                  required
                  className="block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-800 file:text-gray-100 hover:file:bg-blue-700 cursor-pointer"
                />
              </div>

              <div>
                <label htmlFor="reviewType" className="block mb-2 text-sm font-medium text-gray-300">
                  Тип отзыва
                </label>
                <select
                  id="reviewType"
                  name="reviewType"
                  value={reviewType}
                  onChange={(e) => setReviewType(e.target.value as 'image' | 'video')}
                  required
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-gray-100 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                >
                  <option value="image">Фото</option>
                  <option value="video">Видео</option>
                </select>
              </div>

              <div>
                <label htmlFor="altText" className="block mb-2 text-sm font-medium text-gray-300">
                  Альтернативный текст (для фото, необязательно)
                </label>
                <input
                  type="text"
                  id="altText"
                  name="altText"
                  value={altText}
                  onChange={(e) => setAltText(e.target.value)}
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-gray-100 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                  placeholder="Например: Довольный клиент рядом с новым автомобилем"
                />
              </div>

              {uploadError && (
                <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-2 rounded-lg text-sm">
                  {uploadError}
                </div>
              )}

              {uploadSuccess && (
                <div className="bg-green-900/50 border border-green-700 text-green-300 px-4 py-2 rounded-lg text-sm">
                  {uploadSuccess}
                </div>
              )}

              <button
                type="submit"
                disabled={uploading || !reviewFile}
                className="w-full sm:w-auto bg-green-700 hover:bg-green-600 text-white font-medium py-2.5 px-5 rounded-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {uploading ? 'Загрузка...' : 'Добавить отзыв'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default AdminPanel;