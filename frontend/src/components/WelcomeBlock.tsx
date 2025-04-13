const WelcomeBlock = () => {
  return (
    <section 
      className="py-8 sm:py-12 md:py-16 rounded-xl relative bg-cover bg-center"
      style={{
        backgroundImage: "url('/src/assets/car-background.jpg')",
      }}
    >
      <div 
        className="absolute inset-0 rounded-lg"
        style={{
          background: 'linear-gradient(to right, rgb(17, 24, 39) 0%, rgba(17, 24, 39, 0.7) 50%, rgba(17, 24, 39, 0) 100%)'
        }}
      ></div>
      
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <header className="text-left mb-8 md:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-100 mb-2 md:mb-4">
            Авто и спецтехника из-за Китая, Кореи, Японии и Европы
          </h1>
          <p className="text-lg sm:text-xl text-gray-300 mb-6 md:mb-8">
            Немного информации о компании
          </p>
          <button className="w-full sm:w-auto bg-blue-800 hover:bg-blue-900 text-gray-100 font-medium py-2 sm:py-3 px-6 sm:px-8 rounded-lg transition-colors duration-300 shadow-md">
            Подобрать автомобиль
          </button>
        </header>
        
        <div className="mt-10 md:mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          <div className="bg-gray-800 bg-opacity-75 p-4 sm:p-6 rounded-lg shadow-md text-center border border-gray-800">
            <p className="text-base sm:text-lg font-semibold text-gray-200">Факты и статистика</p>
          </div>
          <div className="bg-gray-800 bg-opacity-75 p-4 sm:p-6 rounded-lg shadow-md text-center border border-gray-800">
            <p className="text-base sm:text-lg font-semibold text-gray-200">Факты и статистика</p>
          </div>
          <div className="bg-gray-800 bg-opacity-75 p-4 sm:p-6 rounded-lg shadow-md text-center border border-gray-800">
            <p className="text-base sm:text-lg font-semibold text-gray-200">Факты и статистика</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WelcomeBlock;
