import { useEffect, useRef, useState } from 'react';

const faqItems = [
  {
    question: 'Какие способы оплаты вы предлагаете?',
    answer:
      'Мы принимаем оплату через банки ВТБ и АТБ. Возможна оплата в юанях (CNY), долларах (USD) или рублях (RUB) в зависимости от условий сделки.',
  },
  {
    question: 'Предоставляете ли вы послепродажное обслуживание?',
    answer:
      'Да. Мы обеспечиваем полное послепродажное сопровождение: консультации по эксплуатации, помощь с запчастями, техническая поддержка.',
  },
  {
    question: 'Через какие границы вы отправляете грузы?',
    answer:
      'Мы работаем через основные погранпереходы: Забайкальск, Уссурийск, Хоргос, Благовещенск и другие.',
  },
  {
    question: 'Как отправляется техника?',
    answer:
      'Автомобили и колесная техника отправляются на автовозах. Запчасти и компактные грузы — в контейнерах.',
  },
  {
    question: 'Какие сроки доставки?',
    answer:
      'Сроки зависят от маршрута и типа перевозки. В среднем доставка занимает от 15 до 30 дней.',
  },
];

const FaqBlock = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(0);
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

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      ref={sectionRef}
      className="py-12 sm:py-16 px-4 overflow-hidden"
    >
      <div className="container mx-auto max-w-3xl">
        <h2
          className={`text-3xl md:text-4xl font-bold text-center mb-10 text-gray-100 transform transition-all duration-1000 ease-out
          ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
        >
          Часто задаваемые вопросы
        </h2>

        <div className="space-y-4">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`bg-gray-800 rounded-xl border transition-all duration-300 overflow-hidden transform
                ${isOpen ? 'border-blue-500' : 'border-gray-700'}
                ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}
                style={{ transitionDelay: `${150 + index * 100}ms` }}
              >
                <button
                  onClick={() => toggle(index)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left px-5 sm:px-6 py-4 sm:py-5 hover:bg-gray-700 transition-colors duration-200 focus:outline-none"
                >
                  <span className="text-base sm:text-lg font-semibold text-gray-100">
                    {item.question}
                  </span>
                  <svg
                    className={`flex-shrink-0 w-5 h-5 text-blue-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 sm:px-6 pb-4 sm:pb-5 text-sm sm:text-base text-gray-400 leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FaqBlock;
