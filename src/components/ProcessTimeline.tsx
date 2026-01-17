import { useEffect, useRef, useState } from "react";
import { FileText, Search, ClipboardCheck, Ship, FileCheck, Package } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const ProcessTimeline = () => {
  const [activeStep, setActiveStep] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const { t, isRTL } = useLanguage();

  const steps = [
    { icon: FileText, key: "quote" },
    { icon: Search, key: "sourcing" },
    { icon: ClipboardCheck, key: "inspection" },
    { icon: Ship, key: "shipping" },
    { icon: FileCheck, key: "customs" },
    { icon: Package, key: "delivery" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [steps.length]);

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            {t("process.sectionLabel")}
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mt-4 mb-6">
            {t("process.sectionTitle")}
          </h2>
        </div>

        <div ref={containerRef} className="relative max-w-6xl mx-auto">
          {/* Progress line */}
          <div className="absolute top-24 left-0 right-0 h-1 bg-border hidden lg:block">
            <div
              className="h-full bg-primary transition-all duration-500 ease-out"
              style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
            />
          </div>

          {/* Steps */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = index <= activeStep;
              const isCurrent = index === activeStep;

              return (
                <div
                  key={index}
                  className={`flex flex-col items-center text-center transition-all duration-500 ${
                    isActive ? "opacity-100" : "opacity-40"
                  }`}
                >
                  {/* Icon container */}
                  <div
                    className={`w-16 h-16 lg:w-20 lg:h-20 rounded-2xl flex items-center justify-center mb-4 transition-all duration-500 relative ${
                      isCurrent
                        ? "bg-primary text-primary-foreground scale-110 glow"
                        : isActive
                        ? "bg-primary/20 text-primary"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    <Icon className="w-8 h-8 lg:w-10 lg:h-10" />
                    
                    {/* Pulse animation for current step */}
                    {isCurrent && (
                      <div className="absolute inset-0 rounded-2xl bg-primary animate-ping opacity-20" />
                    )}
                  </div>

                  {/* Step number */}
                  <span
                    className={`text-sm font-bold mb-2 ${
                      isActive ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    0{index + 1}
                  </span>

                  {/* Title */}
                  <h3
                    className={`font-semibold mb-2 ${
                      isActive ? "text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {t(`process.steps.${step.key}.title`)}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground hidden lg:block">
                    {t(`process.steps.${step.key}.desc`)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessTimeline;
