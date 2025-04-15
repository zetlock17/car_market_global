import React, { useEffect, useRef, useState } from 'react';

const ContactBlock = () => {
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
      type: 'phone',
      title: 'Телефон',
      description: 'Позвоните нам для консультации',
      link: 'tel:+7XXXXXXXXXX',
      text: '+7 (XXX) XXX-XX-XX',
      delay: 0
    },
    {
      type: 'email',
      title: 'Email',
      description: 'Напишите нам на электронную почту',
      link: 'mailto:info@carmarketglobal.com',
      text: 'info@carmarketglobal.com',
      delay: 200
    },
    {
      type: 'telegram',
      title: 'Telegram',
      description: 'Наш телеграм-канал',
      link: 'https://t.me/your_telegram_username',
      text: 'Перейти в Telegram',
      delay: 400
    },
  ];

  return (
    <section 
      ref={sectionRef}
      className="py-16 px-4 bg-gray-900 overflow-hidden"
    >
      <div className="container mx-auto max-w-6xl">
        <h2 
          className={`text-3xl md:text-4xl font-bold text-center mb-8 text-gray-100 transform transition-all duration-1000 ease-out
          ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}
        >
          Связаться с нами
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {contacts.map((contact, index) => (
            <a 
              key={contact.type}
              href={contact.link}
              target={contact.type === 'telegram' ? '_blank' : undefined}
              rel={contact.type === 'telegram' ? 'noopener noreferrer' : undefined}
              className={`block bg-gray-900 rounded-lg border border-gray-700 shadow-lg transition-all duration-700 ease-out
                hover:bg-gray-800 hover:border-gray-600 transform
                ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'}`}
              style={{ transitionDelay: `${500 + contact.delay}ms` }}
            >
              <div className="p-6 flex flex-col items-center">
                <div className="w-16 h-16 bg-blue-800 rounded-full flex items-center justify-center mb-4">
                  {contact.type === 'phone' && (
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  )}
                  {contact.type === 'email' && (
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  )}
                  {contact.type === 'telegram' && (
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M20.665 3.717L2.93 10.595c-1.21.48-1.203 1.113-.221 1.4l4.328 1.35 10.01-6.307c.474-.294.91-.132.553.165l-8.104 7.31-.313 4.44c.443 0 .64-.204.886-.447l2.125-2.065 4.424 3.26c.815.452 1.402.209 1.606-.754l2.895-13.642c.297-1.192-.43-1.735-1.26-1.388z"/>
                    </svg>
                  )}
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-100">{contact.title}</h3>
                <p className="text-gray-400 mb-4 text-center">{contact.description}</p>
                <span 
                  className="bg-blue-800 hover:bg-blue-700 text-white py-2 px-6 rounded-lg transition-colors duration-300 inline-block text-center font-medium"
                >
                  {contact.text}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactBlock;