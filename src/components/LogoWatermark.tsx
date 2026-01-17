import logoImage from "@/assets/zoony-logo.png";

interface LogoWatermarkProps {
  className?: string;
  opacity?: number;
  size?: "sm" | "md" | "lg" | "xl";
  animate?: boolean;
}

const LogoWatermark = ({
  className = "",
  opacity = 0.05,
  size = "lg",
  animate = true,
}: LogoWatermarkProps) => {
  const sizeClasses = {
    sm: "w-32 h-32",
    md: "w-48 h-48",
    lg: "w-72 h-72",
    xl: "w-96 h-96",
  };

  return (
    <div
      className={`absolute pointer-events-none select-none ${className}`}
      style={{ opacity }}
    >
      <img
        src={logoImage}
        alt=""
        className={`${sizeClasses[size]} object-contain ${
          animate ? "animate-float" : ""
        }`}
        style={{
          filter: "grayscale(100%) brightness(2)",
          mixBlendMode: "overlay",
        }}
      />
    </div>
  );
};

export default LogoWatermark;
