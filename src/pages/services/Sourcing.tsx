import { Package, Search, Users, Shield, FileCheck, CheckCircle, ArrowRight, Factory, Globe, Award } from "lucide-react";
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
import { Helmet } from "react-helmet-async";

const Sourcing = () => {
  const { t, isRTL } = useLanguage();

  const features = [
    { icon: Factory, key: "manufacturers" },
    { icon: Search, key: "research" },
    { icon: Shield, key: "verification" },
    { icon: Users, key: "negotiation" },
    { icon: FileCheck, key: "samples" },
    { icon: Globe, key: "multiCategory" },
  ];

  const process = [
    { step: "01", key: "step1" },
    { step: "02", key: "step2" },
    { step: "03", key: "step3" },
    { step: "04", key: "step4" },
    { step: "05", key: "step5" },
  ];

  const stats = [
    { value: "500+", key: "suppliers" },
    { value: "15+", key: "categories" },
    { value: "98%", key: "successRate" },
    { value: "24h", key: "responseTime" },
  ];

  return (
    <div className="min-h-screen bg-background" dir={isRTL ? "rtl" : "ltr"}>
      <Helmet>
        <title>{t("servicePages.sourcing.badge")} | Zoony Group</title>
        <meta name="description" content={t("servicePages.sourcing.subtitle")} />
      </Helmet>
      <Header />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="pt-20 sm:pt-24 pb-16 sm:pb-20 bg-gradient-to-b from-secondary to-background relative overflow-hidden">
        <LogoWatermark className="top-20 right-10" size="xl" opacity={0.03} />
        
        {/* 3D Element */}
        <div className="absolute top-32 right-10 w-32 h-32 hidden lg:block opacity-60">
          <FloatingIcon3D shape="octahedron" color="#E31837" size={1.5} />
        </div>
        
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <ScrollReveal direction="left">
              <div className={isRTL ? "text-right" : ""}>
                <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-primary/10 rounded-full mb-4 sm:mb-6">
                  <Package className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                  <span className="text-primary font-medium text-xs sm:text-sm">{t("servicePages.sourcing.badge")}</span>
                </div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 sm:mb-6">
                  {t("servicePages.sourcing.title")}{" "}
                  <span className="text-primary">{t("servicePages.sourcing.titleHighlight")}</span>
                </h1>
                <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8 max-w-xl">
                  {t("servicePages.sourcing.subtitle")}
                </p>
                <div className={`flex flex-col sm:flex-row gap-3 sm:gap-4 ${isRTL ? "sm:justify-end" : ""}`}>
                  <Button asChild size="lg" className="bg-primary hover:bg-primary/90 gap-2 w-full sm:w-auto">
                    <Link to="/contact">
                      {t("servicePages.sourcing.getStarted")}
                      <ArrowRight className={`w-5 h-5 ${isRTL ? "rotate-180" : ""}`} />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="border-primary/50 hover:bg-primary/10 w-full sm:w-auto">
                    <Link to="/turkey-sourcing">{t("servicePages.sourcing.browseCategories")}</Link>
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
                      <p className="text-xs sm:text-sm text-muted-foreground">{t(`servicePages.sourcing.stats.${stat.key}`)}</p>
                    </div>
                  </Card3D>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <ScrollReveal direction="up">
            <div className={`text-center mb-10 sm:mb-16 ${isRTL ? "text-right" : ""}`}>
              <span className="text-primary font-medium text-xs sm:text-sm uppercase tracking-wider">{t("servicePages.sourcing.features.title")}</span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mt-3 sm:mt-4">
                {t("servicePages.sourcing.features.title")}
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
                        {t(`servicePages.sourcing.features.${feature.key}.title`)}
                      </h3>
                      <p className="text-muted-foreground text-xs sm:text-sm">{t(`servicePages.sourcing.features.${feature.key}.desc`)}</p>
                    </div>
                  </Card3D>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-secondary relative overflow-hidden">
        <div className="container mx-auto px-4">
          <ScrollReveal direction="up">
            <div className={`text-center mb-16 ${isRTL ? "text-right" : ""}`}>
              <span className="text-primary font-medium text-sm uppercase tracking-wider">{t("servicePages.sourcing.process.title")}</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4">
                {t("servicePages.sourcing.process.title")}
              </h2>
            </div>
          </ScrollReveal>

          <div className="space-y-6 max-w-4xl mx-auto">
            {process.map((item, index) => (
              <ScrollReveal key={index} direction={index % 2 === 0 ? "left" : "right"} delay={index * 100}>
                <div className={`flex items-start gap-6 ${isRTL ? "flex-row-reverse" : ""}`}>
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                    <span className="text-2xl font-bold text-primary">{item.step}</span>
                  </div>
                  <div className={`bg-card border border-border rounded-2xl p-6 flex-1 hover:border-primary/30 transition-colors ${isRTL ? "text-right" : ""}`}>
                    <h3 className="text-lg font-bold text-foreground mb-2">{t(`servicePages.sourcing.process.${item.key}.title`)}</h3>
                    <p className="text-muted-foreground">{t(`servicePages.sourcing.process.${item.key}.desc`)}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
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
                <Link to="/turkey-sourcing">
                  {t("cta.getQuote")}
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

export default Sourcing;