import { useState, useEffect, useRef, RefObject } from 'react';

type AnimationDirection = 'up' | 'down' | 'left' | 'right' | 'fade';

interface UseAnimateOnScrollOptions {
  threshold?: number;
  direction?: AnimationDirection;
  distance?: number;
  duration?: number;
  delay?: number;
}

const useAnimateOnScroll = <T extends HTMLElement>(
  options: UseAnimateOnScrollOptions = {}
): [boolean, RefObject<T | null>] => {
  const {
    threshold = 0.1,
    direction = 'up',
    distance = 50,
    duration = 1000,
    delay = 0
  } = options;
  
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<T>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
      
      // Apply initial styles
      if (!isVisible) {
        const translateValue = `${distance}px`;
        let transform = '';
        
        switch (direction) {
          case 'up':
            transform = `translateY(${translateValue})`;
            break;
          case 'down':
            transform = `translateY(-${translateValue})`;
            break;
          case 'left':
            transform = `translateX(${translateValue})`;
            break;
          case 'right':
            transform = `translateX(-${translateValue})`;
            break;
          case 'fade':
            transform = 'scale(0.98)';
            break;
        }
        
        currentRef.style.opacity = '0';
        currentRef.style.transform = transform;
        currentRef.style.transition = `opacity ${duration}ms ease-out, transform ${duration}ms ease-out`;
        currentRef.style.transitionDelay = `${delay}ms`;
      }
      
      // Apply visible styles
      if (isVisible) {
        currentRef.style.opacity = '1';
        currentRef.style.transform = 'translateY(0) translateX(0) scale(1)';
      }
    }

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, [isVisible, threshold, direction, distance, duration, delay]);

  return [isVisible, ref];
};

export default useAnimateOnScroll;
