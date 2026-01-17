import { Ship, Plane, Truck, Package, Globe, Clock, Shield, MapPin, ArrowRight, CheckCircle, Container } from "lucide-react";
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

const Shipping = () => {
  const { t, isRTL } = useLanguage();

  const shippingModes = [
    { icon: Ship, key: "sea", color: "from-blue-500/20 to-blue-500/5" },
    { icon: Plane, key: "air", color: "from-sky-500/20 to-sky-500/5" },
    { icon: Truck, key: "land", color: "from-amber-500/20 to-amber-500/5" },
  ];

  const features = [
    { icon: MapPin, key: "tracking" },
    { icon: Shield, key: "insurance" },
    { icon: Package, key: "customs" },
    { icon: Clock, key: "rates" },
  ];

  const stats = [
    { value: "50K+", key: "shipments" },
    { value: "150+", key: "countries" },
    { value: "95%", key: "onTime" },
    { value: "100+", key: "partners" },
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
          <FloatingIcon3D shape="sphere" color="#E31837" size={1.5} />
        </div>
        
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <ScrollReveal direction="left">
              <div className={isRTL ? "text-right" : ""}>
                <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-primary/10 rounded-full mb-4 sm:mb-6">
                  <Ship className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                  <span className="text-primary font-medium text-xs sm:text-sm">{t("servicePages.shipping.badge")}</span>
                </div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 sm:mb-6">
                  {t("servicePages.shipping.title")}{" "}
                  <span className="text-primary">{t("servicePages.shipping.titleHighlight")}</span>
                </h1>
                <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8 max-w-xl">
                  {t("servicePages.shipping.subtitle")}
                </p>
                <div className={`flex flex-col sm:flex-row gap-3 sm:gap-4 ${isRTL ? "sm:justify-end" : ""}`}>
                  <Button asChild size="lg" className="bg-primary hover:bg-primary/90 gap-2 w-full sm:w-auto">
                    <Link to="/contact">
                      {t("servicePages.shipping.getQuote")}
                      <ArrowRight className={`w-5 h-5 ${isRTL ? "rotate-180" : ""}`} />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="border-primary/50 hover:bg-primary/10 w-full sm:w-auto">
                    <Link to="/services">{t("servicePages.shipping.trackShipment")}</Link>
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
                      <p className="text-xs sm:text-sm text-muted-foreground">{t(`servicePages.shipping.stats.${stat.key}`)}</p>
                    </div>
                  </Card3D>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Shipping Modes */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <ScrollReveal direction="up">
            <div className={`text-center mb-16 ${isRTL ? "text-right" : ""}`}>
              <span className="text-primary font-medium text-sm uppercase tracking-wider">{t("servicePages.shipping.modes.title")}</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4">
                {t("servicePages.shipping.modes.title")}
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid lg:grid-cols-3 gap-8">
            {shippingModes.map((mode, index) => {
              const Icon = mode.icon;
              return (
                <ScrollReveal key={index} direction="up" delay={index * 150}>
                  <Card3D intensity={10}>
                    <div className={`group bg-gradient-to-b ${mode.color} rounded-3xl p-8 border border-border hover:border-primary/50 transition-all h-full ${isRTL ? "text-right" : ""}`}>
                      <div className={`w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 group-hover:scale-110 transition-all ${isRTL ? "mr-0 ml-auto" : ""}`}>
                        <Icon className="w-8 h-8 text-primary" />
                      </div>
                      <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                        {t(`servicePages.shipping.modes.${mode.key}.title`)}
                      </h3>
                      <p className="text-muted-foreground">{t(`servicePages.shipping.modes.${mode.key}.desc`)}</p>
                    </div>
                  </Card3D>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <ScrollReveal direction="up">
            <div className={`text-center mb-16 ${isRTL ? "text-right" : ""}`}>
              <span className="text-primary font-medium text-sm uppercase tracking-wider">{t("servicePages.shipping.features.title")}</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4">
                {t("servicePages.shipping.features.title")}
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <ScrollReveal key={index} direction="up" delay={index * 80}>
                  <div className={`flex flex-col items-center text-center p-6 bg-card rounded-2xl border border-border hover:border-primary/30 transition-colors ${isRTL ? "text-right items-end" : ""}`}>
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="font-bold text-foreground mb-2">{t(`servicePages.shipping.features.${feature.key}.title`)}</h3>
                    <p className="text-sm text-muted-foreground">{t(`servicePages.shipping.features.${feature.key}.desc`)}</p>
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
                  {t("servicePages.shipping.getQuote")}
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

export default Shipping;
