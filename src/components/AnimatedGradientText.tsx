import { ReactNode } from "react";

interface AnimatedGradientTextProps {
  children: ReactNode;
  className?: string;
}

const AnimatedGradientText = ({ children, className = "" }: AnimatedGradientTextProps) => {
  return (
    <span
      className={`inline-block bg-gradient-to-r from-primary via-zoony-gold to-primary bg-[length:200%_auto] bg-clip-text text-transparent animate-shimmer ${className}`}
    >
      {children}
    </span>
  );
};

export default AnimatedGradientText;
