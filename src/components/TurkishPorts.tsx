import { Anchor, Building2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const TurkishPorts = () => {
  const { t } = useLanguage();

  const ports = [
    { key: "istanbul", x: 55, y: 25 },
    { key: "izmir", x: 35, y: 45 },
    { key: "mersin", x: 60, y: 65 },
    { key: "bursa", x: 50, y: 30 },
  ];

  return (
    <section className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            {t("ports.sectionLabel")}
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mt-4 mb-6">
            {t("ports.sectionTitle")}
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Interactive Map */}
          <div className="relative aspect-video bg-card rounded-2xl border border-border overflow-hidden p-8">
            {/* Simplified Turkey shape */}
            <svg
              viewBox="0 0 100 80"
              className="w-full h-full"
              preserveAspectRatio="xMidYMid meet"
            >
              {/* Turkey outline */}
              <path
                d="M10,35 Q20,20 40,25 Q50,20 55,22 Q65,18 75,25 Q85,22 90,30 Q92,40 88,45 Q85,50 80,52 Q75,58 65,60 Q60,65 55,62 Q50,65 45,60 Q35,62 25,55 Q15,50 12,42 Z"
                fill="hsl(var(--muted))"
                stroke="hsl(var(--primary))"
                strokeWidth="0.5"
                className="drop-shadow-lg"
              />
              
              {/* Port markers */}
              {ports.map((port, index) => (
                <g key={index} className="group cursor-pointer">
                  <circle
                    cx={port.x}
                    cy={port.y}
                    r="3"
                    fill="hsl(var(--primary))"
                    className="animate-pulse"
                  />
                  <circle
                    cx={port.x}
                    cy={port.y}
                    r="6"
                    fill="transparent"
                    stroke="hsl(var(--primary))"
                    strokeWidth="0.5"
                    className="animate-ping opacity-50"
                  />
                </g>
              ))}

              {/* Shipping routes */}
              <path
                d="M55,25 Q70,30 90,35"
                fill="none"
                stroke="hsl(var(--primary))"
                strokeWidth="0.3"
                strokeDasharray="2,2"
                className="animate-pulse"
              />
              <path
                d="M35,45 Q20,55 5,60"
                fill="none"
                stroke="hsl(var(--primary))"
                strokeWidth="0.3"
                strokeDasharray="2,2"
                className="animate-pulse"
              />
              <path
                d="M60,65 Q70,75 85,80"
                fill="none"
                stroke="hsl(var(--primary))"
                strokeWidth="0.3"
                strokeDasharray="2,2"
                className="animate-pulse"
              />
            </svg>

            {/* Legend */}
            <div className="absolute bottom-4 left-4 flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span className="text-muted-foreground">Major Ports</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-0.5 bg-primary border-dashed" style={{ borderStyle: 'dashed' }} />
                <span className="text-muted-foreground">Trade Routes</span>
              </div>
            </div>
          </div>

          {/* Port Details */}
          <div className="space-y-4">
            {ports.map((port, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-6 bg-card rounded-xl border border-border hover:border-primary/50 transition-all group"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  {port.key === "bursa" ? (
                    <Building2 className="w-7 h-7 text-primary" />
                  ) : (
                    <Anchor className="w-7 h-7 text-primary" />
                  )}
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-foreground">
                    {t(`ports.${port.key}.name`)}
                  </h4>
                  <p className="text-muted-foreground">
                    {t(`ports.${port.key}.desc`)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TurkishPorts;
