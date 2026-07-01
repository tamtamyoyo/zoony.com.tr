import { Ship, Package, Search, FileCheck, Warehouse, Plane, Truck, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ScrollReveal from "@/components/ScrollReveal";
import Card3D from "@/components/Card3D";
import LogoWatermark from "@/components/LogoWatermark";
import { useLanguage } from "@/contexts/LanguageContext";

const Services = () => {
  const { t, isRTL } = useLanguage();

  const services = [
    {
      icon: Package,
      titleKey: "servicesPage.productSourcing.title",
      descKey: "servicesPage.productSourcing.desc",
      featuresKey: "servicesPage.productSourcing.features",
    },
    {
      icon: Ship,
      titleKey: "servicesPage.seaFreight.title",
      descKey: "servicesPage.seaFreight.desc",
      featuresKey: "servicesPage.seaFreight.features",
    },
    {
      icon: Plane,
      titleKey: "servicesPage.airFreight.title",
      descKey: "servicesPage.airFreight.desc",
      featuresKey: "servicesPage.airFreight.features",
    },
    {
      icon: Truck,
      titleKey: "servicesPage.landTransport.title",
      descKey: "servicesPage.landTransport.desc",
      featuresKey: "servicesPage.landTransport.features",
    },
    {
      icon: Search,
      titleKey: "servicesPage.inspection.title",
      descKey: "servicesPage.inspection.desc",
      featuresKey: "servicesPage.inspection.features",
    },
    {
      icon: FileCheck,
      titleKey: "servicesPage.customs.title",
      descKey: "servicesPage.customs.desc",
      featuresKey: "servicesPage.customs.features",
    },
    {
      icon: Warehouse,
      titleKey: "servicesPage.warehousing.title",
      descKey: "servicesPage.warehousing.desc",
      featuresKey: "servicesPage.warehousing.features",
    },
  ];

  return (
    <div className="min-h-screen bg-background" dir={isRTL ? "rtl" : "ltr"}>
      <Helmet>
        <title>{t("servicesPage.badge")} | Zoony Group</title>
        <meta name="description" content={t("servicesPage.subtitle")} />
      </Helmet>
      <Header />
      <WhatsAppButton />

      {/* Hero */}
      <section className="pt-24 sm:pt-32 pb-12 sm:pb-20 bg-secondary relative overflow-hidden">
        <LogoWatermark className="top-20 right-10 hidden sm:block" size="xl" opacity={0.03} />
        
        <div className="container mx-auto px-4">
          <ScrollReveal direction="up">
            <div className={`text-center max-w-3xl mx-auto ${isRTL ? "text-right" : ""}`}>
              <span className="text-primary font-medium text-xs sm:text-sm uppercase tracking-wider">
                {t("servicesPage.badge")}
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-foreground mt-3 sm:mt-4 mb-4 sm:mb-6">
                {t("servicesPage.title")}
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground px-2">
                {t("servicesPage.subtitle")}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 sm:py-24 relative">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              const features = t(service.featuresKey);
              return (
                <ScrollReveal key={index} direction="up" delay={index * 100}>
                  <Card3D intensity={10}>
                    <div className={`group bg-card rounded-2xl p-5 sm:p-8 border border-border hover:border-primary/50 transition-all duration-300 h-full ${isRTL ? "text-right" : ""}`}>
                      <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 sm:mb-6 group-hover:bg-primary/20 group-hover:scale-110 transition-all ${isRTL ? "mr-0 ml-auto" : ""}`}>
                        <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2 sm:mb-3 group-hover:text-primary transition-colors">
                        {t(service.titleKey)}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-4 sm:mb-6">{t(service.descKey)}</p>
                      <ul className="space-y-1.5 sm:space-y-2">
                        {(Array.isArray(features) ? features : []).map((feature: string, i: number) => (
                          <li key={i} className={`flex items-center gap-2 text-xs sm:text-sm text-muted-foreground ${isRTL ? "flex-row-reverse" : ""}`}>
                            <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-primary shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Card3D>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 sm:py-20 bg-secondary relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent" />
        
        <div className="container mx-auto px-4 relative z-10">
          <ScrollReveal direction="up">
            <div className={`text-center max-w-2xl mx-auto ${isRTL ? "text-right" : ""}`}>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 sm:mb-6">
                {t("servicesPage.cta.title")}
              </h2>
              <p className="text-muted-foreground mb-6 sm:mb-8 text-sm sm:text-base">
                {t("servicesPage.cta.desc")}
              </p>
              <Button asChild size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90 glow hover-glow">
                <Link to="/contact" className={`flex items-center justify-center gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                  {t("servicesPage.cta.button")}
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

export default Services;
