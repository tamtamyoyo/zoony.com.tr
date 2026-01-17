import { useEffect, useState } from "react";

const ScrollProgressIndicator = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPosition = window.scrollY;
      const currentProgress = (scrollPosition / totalHeight) * 100;
      setProgress(currentProgress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-1 z-[100] bg-transparent">
      <div
        className="h-full bg-gradient-to-r from-primary to-zoony-gold transition-all duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />
      {/* Glow effect at the end */}
      <div
        className="absolute top-0 h-full w-8 bg-gradient-to-r from-transparent to-primary/50 blur-sm"
        style={{ left: `calc(${progress}% - 2rem)`, opacity: progress > 5 ? 1 : 0 }}
      />
    </div>
  );
};

export default ScrollProgressIndicator;
