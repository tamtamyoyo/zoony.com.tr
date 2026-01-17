import { ReactNode, useEffect, useRef, useState } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  direction?: "up" | "down" | "left" | "right" | "fade";
  delay?: number;
  duration?: number;
  threshold?: number;
}

const ScrollReveal = ({
  children,
  className = "",
  direction = "up",
  delay = 0,
  duration = 600,
  threshold = 0.1,
}: ScrollRevealProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold, rootMargin: "50px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  const getInitialStyles = () => {
    const base = { opacity: 0, transition: `all ${duration}ms ease-out ${delay}ms` };
    switch (direction) {
      case "up":
        return { ...base, transform: "translateY(40px)" };
      case "down":
        return { ...base, transform: "translateY(-40px)" };
      case "left":
        return { ...base, transform: "translateX(40px)" };
      case "right":
        return { ...base, transform: "translateX(-40px)" };
      default:
        return base;
    }
  };

  const getVisibleStyles = () => ({
    opacity: 1,
    transform: "translate(0)",
    transition: `all ${duration}ms ease-out ${delay}ms`,
  });

  return (
    <div
      ref={ref}
      className={className}
      style={isVisible ? getVisibleStyles() : getInitialStyles()}
    >
      {children}
    </div>
  );
};

export default ScrollReveal;
