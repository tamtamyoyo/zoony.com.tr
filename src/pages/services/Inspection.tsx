import { ClipboardCheck, Eye, FileCheck, Camera, AlertTriangle, CheckCircle, ArrowRight, Search, Shield, Award } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ScrollReveal from "@/components/ScrollReveal";
import Card3D from "@/components/Card3D";
import LogoWatermark from "@/components/LogoWatermark";
import FloatingIcon3D from "@/components/FloatingIcon3D";
import { useLanguage } from "@/contexts/LanguageContext";

const Inspection = () => {
  const { t, isRTL } = useLanguage();

  const inspectionTypes = [
    { icon: Eye, key: "preProduction" },
    { icon: Search, key: "during" },
    { icon: ClipboardCheck, key: "preShipment" },
    { icon: Shield, key: "factory" },
  ];

  const benefits = [
    { icon: Award, key: "certified" },
    { icon: FileCheck, key: "detailed" },
    { icon: Camera, key: "fast" },
    { icon: AlertTriangle, key: "global" },
  ];

  const stats = [
    { value: "10K+", key: "inspections" },
    { value: "500+", key: "factories" },
    { value: "99.5%", key: "accuracy" },
    { value: "24h", key: "turnaround" },
  ];

  return (
    <div className="min-h-screen bg-background" dir={isRTL ? "rtl" : "ltr"}>
      <Header />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="pt-20 sm:pt-24 pb-16 sm:pb-20 bg-gradient-to-b from-secondary to-background relative overflow-hidden">
        <LogoWatermark className="top-20 right-10" size="xl" opacity={0.03} />
        
        {/* 3D Element */}
        <div className="absolute top-32 right-10 w-32 h-32 hidden lg:block opacity-60">
          <FloatingIcon3D shape="box" color="#E31837" size={1.5} />
        </div>
        
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <ScrollReveal direction="left">
              <div className={isRTL ? "text-right" : ""}>
                <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-primary/10 rounded-full mb-4 sm:mb-6">
                  <ClipboardCheck className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                  <span className="text-primary font-medium text-xs sm:text-sm">{t("servicePages.inspection.badge")}</span>
                </div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 sm:mb-6">
                  {t("servicePages.inspection.title")}{" "}
                  <span className="text-primary">{t("servicePages.inspection.titleHighlight")}</span>
                </h1>
                <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8 max-w-xl">
                  {t("servicePages.inspection.subtitle")}
                </p>
                <div className={`flex flex-col sm:flex-row gap-3 sm:gap-4 ${isRTL ? "sm:justify-end" : ""}`}>
                  <Button asChild size="lg" className="bg-primary hover:bg-primary/90 gap-2 w-full sm:w-auto">
                    <Link to="/contact">
                      {t("servicePages.inspection.getStarted")}
                      <ArrowRight className={`w-5 h-5 ${isRTL ? "rotate-180" : ""}`} />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="border-primary/50 hover:bg-primary/10 w-full sm:w-auto">
                    <Link to="/services">{t("servicePages.inspection.learnMore")}</Link>
                  </Button>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={200}>
              <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-8 lg:mt-0">
                {stats.map((stat, index) => (
                  <Card3D key={index} intensity={8}>
                    <div className="bg-card border border-border rounded-xl sm:rounded-2xl p-4 sm:p-6 text-center hover:border-primary/50 transition-colors">
                      <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-1 sm:mb-2">{stat.value}</p>
                      <p className="text-xs sm:text-sm text-muted-foreground">{t(`servicePages.inspection.stats.${stat.key}`)}</p>
                    </div>
                  </Card3D>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Inspection Types */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <ScrollReveal direction="up">
            <div className={`text-center mb-16 ${isRTL ? "text-right" : ""}`}>
              <span className="text-primary font-medium text-sm uppercase tracking-wider">{t("servicePages.inspection.types.title")}</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4">
                {t("servicePages.inspection.types.title")}
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-6">
            {inspectionTypes.map((type, index) => {
              const Icon = type.icon;
              return (
                <ScrollReveal key={index} direction="up" delay={index * 100}>
                  <Card3D intensity={8}>
                    <div className={`group bg-card rounded-2xl p-8 border border-border hover:border-primary/50 transition-all h-full ${isRTL ? "text-right" : ""}`}>
                      <div className={`w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 group-hover:scale-110 transition-all ${isRTL ? "mr-0 ml-auto" : ""}`}>
                        <Icon className="w-7 h-7 text-primary" />
                      </div>
                      <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                        {t(`servicePages.inspection.types.${type.key}.title`)}
                      </h3>
                      <p className="text-muted-foreground">{t(`servicePages.inspection.types.${type.key}.desc`)}</p>
                    </div>
                  </Card3D>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <ScrollReveal direction="up">
            <div className={`text-center mb-16 ${isRTL ? "text-right" : ""}`}>
              <span className="text-primary font-medium text-sm uppercase tracking-wider">{t("servicePages.inspection.benefits.title")}</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4">
                {t("servicePages.inspection.benefits.title")}
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <ScrollReveal key={index} direction="up" delay={index * 100}>
                  <div className={`text-center ${isRTL ? "text-right" : ""}`}>
                    <div className={`w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 mx-auto ${isRTL ? "mr-0 ml-auto" : ""}`}>
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-2">{t(`servicePages.inspection.benefits.${benefit.key}.title`)}</h3>
                    <p className="text-sm text-muted-foreground">{t(`servicePages.inspection.benefits.${benefit.key}.desc`)}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-primary/5">
        <div className="container mx-auto px-4">
          <ScrollReveal direction="up">
            <div className={`text-center max-w-2xl mx-auto ${isRTL ? "text-right" : ""}`}>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                {t("cta.title")}
              </h2>
              <p className="text-muted-foreground mb-8">
                {t("cta.subtitle")}
              </p>
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 gap-2">
                <Link to="/contact">
                  {t("servicePages.inspection.getStarted")}
                  <ArrowRight className={`w-5 h-5 ${isRTL ? "rotate-180" : ""}`} />
                </Link>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Inspection;
