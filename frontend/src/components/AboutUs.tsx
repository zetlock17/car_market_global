import { useEffect, useRef, useState } from 'react';

const AboutUs = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  const contacts = [
    {
      icon: '✈️',
      title: 'Telegram',
      description: 'Подписывайтесь на наш канал и пишите нам напрямую',
      link: 'https://t.me/car_market_global',
      text: '@car_market_global',
      delay: 100
    },
    {
      icon: '📷',
      title: 'Instagram',
      description: 'Фото автомобилей и свежие новости в Instagram',
      link: 'https://www.instagram.com/carmarket_global_125?igsh=MTB4bmFueHlsMnhzbw%3D%3D&utm_source=qr',
      text: '@carmarket_global_125',
      delay: 200
    },
    {
      icon: '💬',
      title: 'Диалог в телеграм',
      description: 'Свяжитесь с нами напрямую',
      link: 'https://t.me/gold_digga_88',
      text: '@gold_digga_88',
      delay: 300
    },
    {
      icon: '☎️',
      title: 'Телефон',
      description: 'Позвоните нам для консультации',
      link: 'tel:+79089993330',
      text: '+7 908 999 333 0',
      delay: 400
    }
  ];

  return (
    <section 
      ref={sectionRef}
      className="py-8 px-4 min-h-[calc(100vh-200px)] flex items-center"
    >
      <div className="w-full max-w-4xl mx-auto">
        {/* Header */}
        <div 
          className={`text-center mb-12 transform transition-all duration-1000 ease-out
          ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Контакты
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Свяжитесь с нами любым удобным способом. Мы всегда готовы помочь вам найти идеальный автомобиль.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {contacts.map((contact, index) => (
            <div
              key={index}
              className={`transform transition-all duration-1000 ease-out
              ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
              style={{ transitionDelay: `${contact.delay}ms` }}
            >
              <a
                href={contact.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex bg-gray-800 rounded-xl border border-gray-700 p-6 hover:bg-gray-750 hover:border-blue-500 transition-all duration-300 hover:scale-105 hover:shadow-xl group min-h-[140px]"
              >
                <div className="flex items-start space-x-4">
                  <div className="text-4xl group-hover:scale-110 transition-transform duration-300">
                    {contact.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
                      {contact.title}
                    </h3>
                    <p className="text-gray-400 text-sm mb-3 min-h-[2.5rem] leading-5">
                      {contact.description}
                    </p>
                    <p className="text-blue-400 font-medium group-hover:text-blue-300 transition-colors">
                      {contact.text}
                    </p>
                  </div>
                  <div className="text-gray-500 group-hover:text-blue-400 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </div>
                </div>
              </a>
            </div>
          ))}
        </div>

        {/* Адрес офиса */}
        <div
          className={`mt-6 transform transition-all duration-1000 ease-out
          ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
          style={{ transitionDelay: '500ms' }}
        >
          <div className="flex items-start space-x-4 bg-gray-800 rounded-xl border border-gray-700 p-6">
            <div className="text-4xl">📍</div>
            <div>
              <h3 className="text-xl font-semibold text-white mb-2">Офис</h3>
              <p className="text-gray-300">г. Владивосток, ул. Маковского, 48а</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
