import { useEffect, useState } from "react";
import logoImage from "@/assets/zoony-logo.png";

interface LoadingScreenProps {
  onComplete?: () => void;
  minDuration?: number;
}

const LoadingScreen = ({ onComplete, minDuration = 1200 }: LoadingScreenProps) => {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const startTime = Date.now();
    
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min((elapsed / minDuration) * 100, 100);
      setProgress(newProgress);

      if (newProgress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsVisible(false);
          onComplete?.();
        }, 300);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [minDuration, onComplete]);

  if (!isVisible) return null;

  return (
    <div
      className={`fixed inset-0 z-[200] bg-background flex flex-col items-center justify-center transition-opacity duration-500 ${
        progress >= 100 ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Logo with pulse animation */}
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-primary/30 blur-3xl rounded-full animate-pulse" />
        <img
          src={logoImage}
          alt="Zoony Group"
          className="w-32 h-32 object-contain relative z-10 animate-float"
        />
      </div>

      {/* Loading text */}
      <p className="text-muted-foreground text-lg mb-6 animate-pulse">Loading...</p>

      {/* Progress bar */}
      <div className="w-64 h-1 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-primary to-zoony-gold transition-all duration-100 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Progress percentage */}
      <p className="text-muted-foreground text-sm mt-3 font-mono">{Math.round(progress)}%</p>

      {/* Decorative elements */}
      <div className="absolute top-1/4 left-1/4 w-32 h-32 border border-primary/10 rounded-full animate-spin-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-24 h-24 border border-primary/5 rounded-full animate-spin-slow" style={{ animationDirection: "reverse" }} />
    </div>
  );
};

export default LoadingScreen;
