import { MapPin, Factory, FileText, DollarSign } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import AnimatedCounter from "./AnimatedCounter";
import ScrollReveal from "./ScrollReveal";
import Card3D from "./Card3D";

const WhyTurkey = () => {
  const { t, isRTL } = useLanguage();

  const features = [
    { icon: MapPin, key: "location" },
    { icon: Factory, key: "manufacturing" },
    { icon: FileText, key: "trade" },
    { icon: DollarSign, key: "cost" },
  ];

  const stats = [
    { value: 250, suffix: "B+", labelKey: "turkey.stats.exportVolume" },
    { value: 6, suffix: "", labelKey: "turkey.stats.manufacturingRank" },
    { value: 7, suffix: "", labelKey: "turkey.stats.textileRank" },
    { value: 200, suffix: "+", labelKey: "turkey.stats.tradePartners" },
  ];

  return (
    <section className="py-24 bg-secondary relative overflow-hidden">
      {/* Turkish-inspired pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <pattern id="turkishPattern" width="10" height="10" patternUnits="userSpaceOnUse">
            <circle cx="5" cy="5" r="3" fill="#E31837" />
            <path d="M0,0 L10,10 M10,0 L0,10" stroke="#E31837" strokeWidth="0.5" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#turkishPattern)" />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className={`grid lg:grid-cols-2 gap-16 items-center ${isRTL ? "lg:grid-flow-dense" : ""}`}>
          {/* Content */}
          <ScrollReveal direction={isRTL ? "right" : "left"} className={isRTL ? "lg:col-start-2" : ""}>
            <div className={isRTL ? "text-right" : ""}>
              <span className="text-primary font-medium text-sm uppercase tracking-wider">
                {t("turkey.sectionTitle")}
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-foreground mt-4 mb-6">
                {t("turkey.sectionSubtitle")}
              </h2>
              <p className="text-lg text-muted-foreground mb-10">
                {t("turkey.description")}
              </p>

              <div className="grid sm:grid-cols-2 gap-6">
                {features.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <Card3D key={index} intensity={10}>
                      <div
                        className={`bg-card p-6 rounded-xl border border-border hover:border-primary/50 transition-all duration-300 group ${isRTL ? "text-right" : ""}`}
                      >
                        <div className={`w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-primary/20 transition-all ${isRTL ? "mr-0 ml-auto" : ""}`}>
                          <Icon className="w-6 h-6 text-primary icon-hover-bounce" />
                        </div>
                        <h4 className="font-semibold text-foreground mb-2">
                          {t(`turkey.${feature.key}.title`)}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {t(`turkey.${feature.key}.desc`)}
                        </p>
                      </div>
                    </Card3D>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>

          {/* Stats */}
          <ScrollReveal direction={isRTL ? "left" : "right"} delay={200} className={isRTL ? "lg:col-start-1" : ""}>
            <div className="relative">
              <div className="bg-card rounded-3xl p-8 border border-border card-glow-hover">
                <h3 className={`text-2xl font-bold text-foreground mb-8 ${isRTL ? "text-right" : "text-center"}`}>
                  {t("turkey.stats.title")}
                </h3>
                
                <div className="space-y-6">
                  <div className={`flex justify-between items-center p-4 bg-secondary rounded-xl hover:bg-secondary/80 transition-colors ${isRTL ? "flex-row-reverse" : ""}`}>
                    <span className="text-muted-foreground">{t("turkey.stats.exportVolume")}</span>
                    <span className="text-2xl font-bold text-primary">
                      $<AnimatedCounter end={250} suffix="B+" />
                    </span>
                  </div>
                  <div className={`flex justify-between items-center p-4 bg-secondary rounded-xl hover:bg-secondary/80 transition-colors ${isRTL ? "flex-row-reverse" : ""}`}>
                    <span className="text-muted-foreground">{t("turkey.stats.manufacturingRank")}</span>
                    <span className="text-2xl font-bold text-primary">
                      #<AnimatedCounter end={6} /> {t("turkey.stats.europe")}
                    </span>
                  </div>
                  <div className={`flex justify-between items-center p-4 bg-secondary rounded-xl hover:bg-secondary/80 transition-colors ${isRTL ? "flex-row-reverse" : ""}`}>
                    <span className="text-muted-foreground">{t("turkey.stats.textileRank")}</span>
                    <span className="text-2xl font-bold text-primary">
                      #<AnimatedCounter end={7} /> {t("turkey.stats.world")}
                    </span>
                  </div>
                  <div className={`flex justify-between items-center p-4 bg-secondary rounded-xl hover:bg-secondary/80 transition-colors ${isRTL ? "flex-row-reverse" : ""}`}>
                    <span className="text-muted-foreground">{t("turkey.stats.tradePartners")}</span>
                    <span className="text-2xl font-bold text-primary">
                      <AnimatedCounter end={200} suffix="+" />
                    </span>
                  </div>
                </div>

                {/* Turkish flag colors decoration */}
                <div className="flex gap-2 justify-center mt-8">
                  <div className="w-16 h-2 rounded-full bg-primary animate-pulse" />
                  <div className="w-4 h-2 rounded-full bg-foreground/20" />
                  <div className="w-4 h-2 rounded-full bg-primary animate-pulse" style={{ animationDelay: "0.5s" }} />
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-primary/10 rounded-full blur-xl animate-pulse" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/5 rounded-full blur-xl animate-float" />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default WhyTurkey;
