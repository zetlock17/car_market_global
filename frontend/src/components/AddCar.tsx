import React, { useState, ChangeEvent, FormEvent } from 'react';
import { addCar } from '../services/carService';

const carTypes = [
  { value: 'automobile', label: 'Легковая' },
  { value: 'special', label: 'Спецтехника' },
  { value: 'cargo_passenger', label: 'Грузопассажирская' }
];

const currencies = [
  { value: 'yuan', label: 'Юани' },
  { value: 'yen', label: 'Йены' },
  { value: 'won', label: 'Воны' },
  { value: 'dollar', label: 'Доллары' },
  { value: 'euro', label: 'Евро' }
];

const AddCar = () => {
  // Form state
  const [carType, setCarType] = useState('automobile');
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [productionDate, setProductionDate] = useState('');
  const [mileage, setMileage] = useState<number | ''>('');
  const [transmission, setTransmission] = useState('');
  const [engine, setEngine] = useState('');
  const [priceRub, setPriceRub] = useState<number | ''>('');
  const [priceForeign, setPriceForeign] = useState<number | ''>('');
  const [currency, setCurrency] = useState('');
  const [exchangeRate, setExchangeRate] = useState<number | ''>('');
  const [description, setDescription] = useState('');
  const [photos, setPhotos] = useState<FileList | null>(null);

  // UI state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [photoPreviewUrls, setPhotoPreviewUrls] = useState<string[]>([]);

  const handlePhotosChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setPhotos(e.target.files);
      
      // Generate preview URLs
      const urls: string[] = [];
      for (let i = 0; i < e.target.files.length; i++) {
        urls.push(URL.createObjectURL(e.target.files[i]));
      }
      setPhotoPreviewUrls(urls);
    } else {
      setPhotos(null);
      setPhotoPreviewUrls([]);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    setSuccess(null);

    // Validations
    if (!brand || !model || !productionDate || mileage === '' || !transmission || 
        !engine || priceRub === '') {
      setError('Пожалуйста, заполните все обязательные поля');
      setIsSubmitting(false);
      return;
    }

    // Create form data for submission
    const formData = new FormData();
    formData.append('car_type', carType);
    formData.append('brand', brand);
    formData.append('model', model);
    formData.append('production_date', productionDate);
    formData.append('mileage', mileage.toString());
    formData.append('transmission', transmission);
    formData.append('engine', engine);
    formData.append('price_rub', priceRub.toString());
    
    if (priceForeign !== '') formData.append('price_foreign', priceForeign.toString());
    if (currency) formData.append('currency', currency);
    if (exchangeRate !== '') formData.append('exchange_rate', exchangeRate.toString());
    if (description) formData.append('description', description);
    
    // Append photos if any
    if (photos && photos.length > 0) {
      for (let i = 0; i < photos.length; i++) {
        formData.append('photos', photos[i]);
      }
    }

    try {
      const result = await addCar(formData);
      setSuccess(`Автомобиль "${result.brand} ${result.model}" успешно добавлен!`);
      
      // Reset form
      setCarType('automobile');
      setBrand('');
      setModel('');
      setProductionDate('');
      setMileage('');
      setTransmission('');
      setEngine('');
      setPriceRub('');
      setPriceForeign('');
      setCurrency('');
      setExchangeRate('');
      setDescription('');
      setPhotos(null);
      setPhotoPreviewUrls([]);
      
      // Reset file input
      const fileInput = document.getElementById('car-photos') as HTMLInputElement;
      if (fileInput) fileInput.value = '';
      
    } catch (err: any) {
      setError(err.message || 'Не удалось добавить автомобиль. Пожалуйста, попробуйте снова.');
      console.error('Error adding car:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Car Type */}
        <div>
          <label htmlFor="car-type" className="block mb-2 text-sm font-medium text-gray-300">
            Тип автомобиля *
          </label>
          <select
            id="car-type"
            value={carType}
            onChange={(e) => setCarType(e.target.value)}
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-gray-100 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
            required
          >
            {carTypes.map(type => (
              <option key={type.value} value={type.value}>{type.label}</option>
            ))}
          </select>
        </div>
        
        {/* Brand */}
        <div>
          <label htmlFor="brand" className="block mb-2 text-sm font-medium text-gray-300">
            Марка *
          </label>
          <input
            type="text"
            id="brand"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-gray-100 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
            placeholder="Lexus"
            required
          />
        </div>
        
        {/* Model */}
        <div>
          <label htmlFor="model" className="block mb-2 text-sm font-medium text-gray-300">
            Модель *
          </label>
          <input
            type="text"
            id="model"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-gray-100 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
            placeholder="RX300"
            required
          />
        </div>
        
        {/* Production Date */}
        <div>
          <label htmlFor="production-date" className="block mb-2 text-sm font-medium text-gray-300">
            Год и месяц выпуска *
          </label>
          <input
            type="text"
            id="production-date"
            value={productionDate}
            onChange={(e) => setProductionDate(e.target.value)}
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-gray-100 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
            placeholder="Январь 2023"
            required
          />
        </div>
        
        {/* Mileage */}
        <div>
          <label htmlFor="mileage" className="block mb-2 text-sm font-medium text-gray-300">
            Пробег (км) *
          </label>
          <input
            type="number"
            id="mileage"
            value={mileage}
            onChange={(e) => setMileage(e.target.value === '' ? '' : Number(e.target.value))}
            min="0"
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-gray-100 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
            placeholder="5000"
            required
            step='1000'
          />
        </div>
        
        {/* Transmission */}
        <div>
          <label htmlFor="transmission" className="block mb-2 text-sm font-medium text-gray-300">
            Коробка передач *
          </label>
          <input
            type="text"
            id="transmission"
            value={transmission}
            onChange={(e) => setTransmission(e.target.value)}
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-gray-100 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
            placeholder="Автомат"
            required
          />
        </div>
        
        {/* Engine */}
        <div>
          <label htmlFor="engine" className="block mb-2 text-sm font-medium text-gray-300">
            ДВС *
          </label>
          <input
            type="text"
            id="engine"
            value={engine}
            onChange={(e) => setEngine(e.target.value)}
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-gray-100 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
            placeholder="2.0T"
            required
          />
        </div>
        
        {/* Price in Rubles */}
        <div>
          <label htmlFor="price-rub" className="block mb-2 text-sm font-medium text-gray-300">
            Цена (руб.) *
          </label>
          <input
            type="number"
            id="price-rub"
            value={priceRub}
            onChange={(e) => setPriceRub(e.target.value === '' ? '' : Number(e.target.value))}
            min="0"
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-gray-100 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
            placeholder="3500000"
            required
          />
        </div>
        
        {/* Price in Foreign Currency */}
        <div>
          <label htmlFor="price-foreign" className="block mb-2 text-sm font-medium text-gray-300">
            Цена в иностранной валюте
          </label>
          <input
            type="number"
            id="price-foreign"
            value={priceForeign}
            onChange={(e) => setPriceForeign(e.target.value === '' ? '' : Number(e.target.value))}
            min="0"
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-gray-100 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
            placeholder="50000"
          />
        </div>
        
        {/* Currency */}
        <div>
          <label htmlFor="currency" className="block mb-2 text-sm font-medium text-gray-300">
            Валюта
          </label>
          <select
            id="currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-gray-100 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
          >
            <option value="">Выберите валюту</option>
            {currencies.map(curr => (
              <option key={curr.value} value={curr.value}>{curr.label}</option>
            ))}
          </select>
        </div>
        
        {/* Exchange Rate */}
        <div>
          <label htmlFor="exchange-rate" className="block mb-2 text-sm font-medium text-gray-300">
            Курс валюты
          </label>
          <input
            type="number"
            id="exchange-rate"
            value={exchangeRate}
            onChange={(e) => setExchangeRate(e.target.value === '' ? '' : Number(e.target.value))}
            min="0"
            step="0.01"
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-gray-100 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
            placeholder="70.5"
          />
        </div>
      </div>
      
      {/* Description */}
      <div>
        <label htmlFor="description" className="block mb-2 text-sm font-medium text-gray-300">
          Описание
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
          className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-gray-100 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
          placeholder="Детальное описание автомобиля..."
        />
      </div>
      
      {/* Photos */}
      <div>
        <label htmlFor="car-photos" className="block mb-2 text-sm font-medium text-gray-300">
          Фотографии
        </label>
        <input
          type="file"
          id="car-photos"
          onChange={handlePhotosChange}
          multiple
          accept="image/*"
          className="block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-800 file:text-gray-100 hover:file:bg-blue-700 cursor-pointer"
        />
        <p className="mt-1 text-xs text-gray-400">Первая фотография будет использоваться как основная</p>
      </div>
      
      {/* Photo Previews */}
      {photoPreviewUrls.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-4">
          {photoPreviewUrls.map((url, index) => (
            <div key={index} className={`relative rounded-lg overflow-hidden h-32 ${index === 0 ? 'ring-2 ring-blue-500' : ''} ${index === 1 ? 'ring-2 ring-blue-500' : ''}`}>
              <img 
                src={url} 
                alt={`Preview ${index + 1}`} 
                className="w-full h-full object-cover"
              />
              {index === 0 && (
                <div className="absolute top-0 right-0 bg-blue-800 text-white text-xs px-2 py-1 rounded-bl-lg">
                  Основное
                </div>
              )}
              {index === 1 && (
                <div className="absolute top-0 right-0 bg-blue-800 text-white text-xs px-2 py-1 rounded-bl-lg">
                  Дополнительная
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      
      {/* Error and Success Messages */}
      {error && (
        <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg text-sm">
          {error}
        </div>
      )}
      
      {success && (
        <div className="bg-green-900/50 border border-green-700 text-green-300 px-4 py-3 rounded-lg text-sm">
          {success}
        </div>
      )}
      
      {/* Submit Button */}
      <div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto bg-green-700 hover:bg-green-600 text-white font-medium py-2.5 px-5 rounded-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Добавление...' : 'Добавить автомобиль'}
        </button>
      </div>
    </form>
  );
};

export default AddCar;