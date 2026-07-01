import { Briefcase, ArrowRight, Target, TrendingUp, Presentation, Lightbulb } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ScrollReveal from "@/components/ScrollReveal";
import Card3D from "@/components/Card3D";
import LogoWatermark from "@/components/LogoWatermark";
import { useLanguage } from "@/contexts/LanguageContext";
import { Helmet } from "react-helmet-async";

const Consulting = () => {
  const { t, isRTL } = useLanguage();

  const features = [
    { icon: Target, key: "marketResearch" },
    { icon: TrendingUp, key: "growthStrategy" },
    { icon: Presentation, key: "feasibility" },
    { icon: Briefcase, key: "legal" },
    { icon: Lightbulb, key: "matching" }
  ];

  return (
    <div className="min-h-screen bg-background" dir={isRTL ? "rtl" : "ltr"}>
      <Helmet>
        <title>{t("servicePages.consulting.badge")} | Zoony Group</title>
        <meta name="description" content={t("servicePages.consulting.subtitle")} />
      </Helmet>
      
      <Header />
      <WhatsAppButton />

      <section className="pt-20 sm:pt-24 pb-16 sm:pb-20 bg-gradient-to-b from-secondary to-background relative overflow-hidden">
        <LogoWatermark className="top-20 right-10" size="xl" opacity={0.03} />
        
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <ScrollReveal direction="left">
              <div className={isRTL ? "text-right" : ""}>
                <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-primary/10 rounded-full mb-4 sm:mb-6">
                  <Briefcase className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                  <span className="text-primary font-medium text-xs sm:text-sm">{t("servicePages.consulting.badge")}</span>
                </div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 sm:mb-6">
                  {t("servicePages.consulting.title")} <span className="text-primary">{t("servicePages.consulting.titleHighlight")}</span>
                </h1>
                <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8 max-w-xl">
                  {t("servicePages.consulting.subtitle")}
                </p>
                <div className={`flex flex-col sm:flex-row gap-3 sm:gap-4 ${isRTL ? "sm:justify-end" : ""}`}>
                  <Button asChild size="lg" className="bg-primary hover:bg-primary/90 gap-2 w-full sm:w-auto">
                    <Link to="/contact">
                      {t("servicePages.consulting.contact")}
                      <ArrowRight className={`w-5 h-5 ${isRTL ? "rotate-180" : ""}`} />
                    </Link>
                  </Button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <ScrollReveal direction="up">
            <div className={`text-center mb-10 sm:mb-16 ${isRTL ? "text-right" : ""}`}>
              <span className="text-primary font-medium text-xs sm:text-sm uppercase tracking-wider">{t("servicePages.consulting.features.title")}</span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mt-3 sm:mt-4">
                {t("servicePages.consulting.features.title")}
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <ScrollReveal key={index} direction="up" delay={index * 100}>
                  <Card3D intensity={8}>
                    <div className={`group bg-card rounded-xl sm:rounded-2xl p-5 sm:p-6 border border-border hover:border-primary/50 transition-all h-full ${isRTL ? "text-right" : ""}`}>
                      <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-primary/10 flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-primary/20 group-hover:scale-110 transition-all ${isRTL ? "mr-0 ml-auto" : ""}`}>
                        <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {t(`servicePages.consulting.features.${feature.key}.title`)}
                      </h3>
                      <p className="text-muted-foreground text-xs sm:text-sm">{t(`servicePages.consulting.features.${feature.key}.desc`)}</p>
                    </div>
                  </Card3D>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Consulting;
