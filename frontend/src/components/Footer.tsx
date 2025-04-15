import React, { useEffect, useRef, useState } from 'react'

const Footer = () => {
  const [isVisible, setIsVisible] = useState(false);
  const footerRef = useRef<HTMLElement>(null);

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

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <footer 
      ref={footerRef}
      className="pt-8 border-t border-gray-700 bg-gray-800 text-center text-gray-400 py-6 w-full overflow-hidden"
    >
        <p 
          className={`transform transition-all duration-1000 ease-out
          ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
        >
          © {new Date().getFullYear()} Car Market Global. Все права защищены.
        </p>
        {/* <p><a 
            href="https://t.me/zetlock17" 
            target="_blank" 
            rel="noopener noreferrer"
          >Разработчик сайта: Крыгин Алексей (@zetlock17)</a></p> */}
    </footer>
  )
}

export default Footer