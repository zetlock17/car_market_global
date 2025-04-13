import { Link } from 'react-router-dom';

const CategoryBlock = () => {
  return (
    <section className="py-8 sm:py-12 md:py-16 px-2 sm:px-4">
      <div className="container mx-auto max-w-7xl">
        {/* <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-100">Категории</h2> */}
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10">
          <Link to="/automobiles" className="group relative overflow-visible flex flex-col items-center">
            <div className="bg-gray-800 rounded-lg p-4 sm:p-6 w-full flex flex-col items-center transition-all duration-300 group-hover:bg-gray-700 border border-gray-700 shadow-xl">
              <div className="w-full h-36 sm:h-40 md:h-48 mb-4 sm:mb-6 overflow-hidden relative -mt-10 sm:-mt-12 md:-mt-16 flex items-center justify-center rounded-lg">
                <img 
                  src="/src/assets/aito-m5.webp" 
                  alt="Легковые автомобили" 
                  className="w-auto h-auto max-w-full max-h-full object-contain rounded-lg transform transition-transform group-hover:scale-105"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-4 text-gray-200">Легковые автомобили</h3>
              <p className="text-sm sm:text-base text-gray-400 mb-4 sm:mb-6 text-center">Автомобили из Китая, Кореи, Японии и Европы</p>
              <button 
                className="bg-blue-800 hover:bg-blue-900 text-white py-1.5 sm:py-2 px-4 sm:px-6 rounded-lg transition-colors duration-300 inline-block text-center font-medium text-sm sm:text-base"
              >
                Выбрать
              </button>
            </div>
          </Link>
          
          <Link to="/special-vehicles" className="group relative overflow-visible flex flex-col items-center">
            <div className="bg-gray-800 rounded-lg p-4 sm:p-6 w-full flex flex-col items-center transition-all duration-300 group-hover:bg-gray-700 border border-gray-700 shadow-xl">
              <div className="w-full h-36 sm:h-40 md:h-48 mb-4 sm:mb-6 overflow-hidden relative -mt-10 sm:-mt-12 md:-mt-16 flex items-center justify-center rounded-lg">
                <img 
                  src="/src/assets/tracktor.webp" 
                  alt="Спецтехника" 
                  className="w-auto h-auto max-w-full max-h-full object-contain rounded-lg transform transition-transform group-hover:scale-105"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-4 text-gray-200">Спецтехника</h3>
              <p className="text-sm sm:text-base text-gray-400 mb-4 sm:mb-6 text-center">Строительная и промышленная спецтехника</p>
              <button 
                className="bg-blue-800 hover:bg-blue-900 text-white py-1.5 sm:py-2 px-4 sm:px-6 rounded-lg transition-colors duration-300 inline-block text-center font-medium text-sm sm:text-base"
              >
                Выбрать
              </button>
            </div>
          </Link>
          
          <Link to="/cargo-passenger-vehicles" className="group relative overflow-visible flex flex-col items-center sm:col-span-2 lg:col-span-1">
            <div className="bg-gray-800 rounded-lg p-4 sm:p-6 w-full flex flex-col items-center transition-all duration-300 group-hover:bg-gray-700 border border-gray-700 shadow-xl">
              <div className="w-full h-36 sm:h-40 md:h-48 mb-4 sm:mb-6 overflow-hidden relative -mt-10 sm:-mt-12 md:-mt-16 flex items-center justify-center rounded-lg">
                <img 
                  src="/src/assets/ford-transit.webp" 
                  alt="Грузовые и пассажирские автомобили" 
                  className="w-auto h-auto max-w-full max-h-full object-contain rounded-lg transform transition-transform group-hover:scale-105"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-4 text-gray-200">Грузовые и пассажирские</h3>
              <p className="text-sm sm:text-base text-gray-400 mb-4 sm:mb-6 text-center">Грузовики и автобусы для коммерческих перевозок</p>
              <button 
                className="bg-blue-800 hover:bg-blue-900 text-white py-1.5 sm:py-2 px-4 sm:px-6 rounded-lg transition-colors duration-300 inline-block text-center font-medium text-sm sm:text-base"
              >
                Выбрать
              </button>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CategoryBlock;