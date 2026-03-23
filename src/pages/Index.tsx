import { useEffect, useRef, Suspense, lazy, useState } from "react";
import { Link } from "react-router-dom";
import {
  Ship,
  Package,
  Search,
  FileCheck,
  Shield,
  Users,
  TrendingUp,
  Globe,
  ArrowRight,
  Check,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AnimatedCounter from "@/components/AnimatedCounter";
import ServiceCard from "@/components/ServiceCard";
import BrandCarousel from "@/components/BrandCarousel";
import OrderTracking from "@/components/OrderTracking";
import WhatsAppButton from "@/components/WhatsAppButton";
import Testimonials from "@/components/Testimonials";
import ProcessTimeline from "@/components/ProcessTimeline";
import PartnersMarquee from "@/components/PartnersMarquee";
import TurkeyExpertise from "@/components/TurkeyExpertise";
import WhyTurkey from "@/components/WhyTurkey";
import TurkishPorts from "@/components/TurkishPorts";
import ParticleBackground from "@/components/ParticleBackground";
import ScrollProgressIndicator from "@/components/ScrollProgressIndicator";
import AnimatedGradientText from "@/components/AnimatedGradientText";
import TypewriterText from "@/components/TypewriterText";
import ScrollReveal from "@/components/ScrollReveal";
import FloatingShapes from "@/components/FloatingShapes";
import LogoWatermark from "@/components/LogoWatermark";
import LoadingScreen from "@/components/LoadingScreen";
import Card3D from "@/components/Card3D";
import logoImage from "@/assets/zoony-logo.png";
import { useLanguage } from "@/contexts/LanguageContext";

// Lazy load 3D components for better performance
const Globe3D = lazy(() => import("@/components/Globe3D"));
const FloatingContainer = lazy(() => import("@/components/FloatingContainer"));
const FloatingCargo3D = lazy(() => import("@/components/FloatingCargo3D"));

const Index = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const { t, isRTL } = useLanguage();
  const [isLoading, setIsLoading] = useState(true);
  const [showTypewriter, setShowTypewriter] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const scrolled = window.scrollY;
        heroRef.current.style.transform = `translateY(${scrolled * 0.3}px)`;
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isLoading) {
      setTimeout(() => setShowTypewriter(true), 300);
    }
  }, [isLoading]);

  const services = [
    {
      icon: Package,
      titleKey: "services.productSourcing.title",
      descKey: "services.productSourcing.description",
      featuresKey: "services.productSourcing.features",
    },
    {
      icon: Ship,
      titleKey: "services.internationalShipping.title",
      descKey: "services.internationalShipping.description",
      featuresKey: "services.internationalShipping.features",
    },
    {
      icon: Search,
      titleKey: "services.inspectionServices.title",
      descKey: "services.inspectionServices.description",
      featuresKey: "services.inspectionServices.features",
    },
    {
      icon: FileCheck,
      titleKey: "services.customsClearance.title",
      descKey: "services.customsClearance.description",
      featuresKey: "services.customsClearance.features",
    },
  ];

  const stats = [
    { value: 15, suffix: "+", labelKey: "stats.yearsExperience" },
    { value: 50, suffix: "+", labelKey: "stats.countriesServed" },
    { value: 10000, suffix: "+", labelKey: "stats.shipmentsDelivered" },
    { value: 99, suffix: "%", labelKey: "stats.clientSatisfaction" },
  ];

  const whyChooseUs = [
    { icon: Shield, key: "qualityCommitment" },
    { icon: Users, key: "clientRelationships" },
    { icon: TrendingUp, key: "innovation" },
    { icon: Globe, key: "globalReach" },
  ];

  const faqs = [
    { qKey: "faq.questions.shipping.q", aKey: "faq.questions.shipping.a" },
    { qKey: "faq.questions.tracking.q", aKey: "faq.questions.tracking.a" },
    { qKey: "faq.questions.customs.q", aKey: "faq.questions.customs.a" },
    { qKey: "faq.questions.insurance.q", aKey: "faq.questions.insurance.a" },
    { qKey: "faq.questions.inspection.q", aKey: "faq.questions.inspection.a" },
  ];

  const certifications = [
    { name: "ISO 9001:2015", descKey: "certifications.quality" },
    { name: "ISO 14001:2015", descKey: "certifications.environmental" },
    { name: "ISO 45001:2018", descKey: "certifications.safety" },
  ];

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} minDuration={1500} />;
  }

  return (
    <div className="min-h-screen bg-background" dir={isRTL ? "rtl" : "ltr"}>
      {/* Global Effects */}
      <ParticleBackground />
      <ScrollProgressIndicator />
      
      <Header />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-hero-pattern" />
        <FloatingShapes />
        
        {/* 3D Floating Cargo Elements */}
        <Suspense fallback={null}>
          <FloatingCargo3D />
        </Suspense>
        
        {/* Logo watermark */}
        <LogoWatermark 
          className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" 
          size="xl" 
          opacity={0.03}
        />
        
        <div
          ref={heroRef}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-30"
          style={{
            background: "radial-gradient(circle, hsl(352, 82%, 47%, 0.2) 0%, transparent 70%)",
          }}
        />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className={`${isRTL ? "text-right" : "text-center lg:text-left"}`}>
              {/* Badge with animation */}
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-fade-in glassmorphism ${isRTL ? "flex-row-reverse" : ""}`}>
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-sm text-primary font-medium">{t("hero.badge")}</span>
              </div>

              {/* Headline with typewriter effect */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
                {showTypewriter ? (
                  <>
                    <TypewriterText text={t("hero.title")} speed={40} />
                    <span className="block mt-2">
                      <AnimatedGradientText className="text-primary">
                        {t("hero.titleHighlight")}
                      </AnimatedGradientText>
                    </span>
                  </>
                ) : (
                  <>
                    {t("hero.title")}
                    <span className="block text-primary mt-2">{t("hero.titleHighlight")}</span>
                  </>
                )}
              </h1>

              {/* Subheadline */}
              <p className="text-lg md:text-xl text-muted-foreground max-w-xl mb-10 animate-slide-up mx-auto lg:mx-0" style={{ animationDelay: "0.8s" }}>
                {t("hero.subtitle")}
              </p>

              {/* CTAs with magnetic effect */}
              <div className={`flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 animate-slide-up ${isRTL ? "sm:flex-row-reverse" : ""}`} style={{ animationDelay: "1s" }}>
                <Button asChild size="lg" className="h-14 px-8 bg-primary hover:bg-primary/90 text-primary-foreground text-lg font-semibold glow hover-glow transition-all duration-300 w-full sm:w-auto">
                  <Link to="/contact" className={`flex items-center gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                    {t("hero.getStarted")}
                    <ArrowRight className={`w-5 h-5 transition-transform group-hover:translate-x-1 ${isRTL ? "rotate-180" : ""}`} />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-14 px-8 border-border hover:bg-secondary hover:border-primary/50 text-lg transition-all duration-300 w-full sm:w-auto">
                  <Link to="/services">{t("hero.exploreServices")}</Link>
                </Button>
              </div>

              {/* Stats with animated counters */}
              <div className={`grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-8 border-t border-border ${isRTL ? "text-right" : ""}`}>
                {stats.map((stat, index) => (
                  <ScrollReveal key={index} direction="up" delay={index * 100}>
                    <div className="text-center group">
                      <div className="text-2xl md:text-3xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                        <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                      </div>
                      <p className="text-xs md:text-sm text-muted-foreground">{t(stat.labelKey)}</p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>

            {/* 3D Globe with logo */}
            <div className="hidden lg:block relative">
              {/* Logo floating above globe */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-8 z-10">
                <img 
                  src={logoImage} 
                  alt="Zoony Group" 
                  className="w-24 h-24 object-contain animate-float drop-shadow-2xl"
                  style={{ filter: "drop-shadow(0 0 20px hsl(352, 82%, 47%, 0.3))" }}
                />
              </div>
              <Suspense fallback={
                <div className="w-full h-[500px] bg-card/50 rounded-2xl animate-pulse flex items-center justify-center">
                  <div className="w-32 h-32 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
                </div>
              }>
                <Globe3D />
              </Suspense>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-primary" />
        </div>
      </section>

      {/* Partners Marquee */}
      <PartnersMarquee />

      {/* Why Turkey Section */}
      <WhyTurkey />

      {/* Turkey Expertise */}
      <TurkeyExpertise />

      {/* Turkish Ports */}
      <TurkishPorts />

      {/* Services Section */}
      <section className="py-24 bg-secondary relative overflow-hidden">
        <LogoWatermark className="top-10 right-10" size="lg" opacity={0.02} />
        
        <div className="container mx-auto px-4">
          <ScrollReveal direction="up">
            <div className={`${isRTL ? "text-right" : "text-center"} mb-16`}>
              <span className="text-primary font-medium text-sm uppercase tracking-wider">{t("services.sectionLabel")}</span>
              <h2 className="text-3xl md:text-5xl font-bold text-foreground mt-4 mb-6">
                {t("services.sectionTitle")}
              </h2>
              <p className={`text-muted-foreground max-w-2xl ${isRTL ? "" : "mx-auto"}`}>
                {t("services.sectionSubtitle")}
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => {
              const features = t(service.featuresKey);
              return (
                <ScrollReveal key={index} direction="up" delay={index * 100}>
                  <ServiceCard
                    icon={service.icon}
                    title={t(service.titleKey)}
                    description={t(service.descKey)}
                    features={Array.isArray(features) ? features : []}
                    delay={index * 100}
                  />
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3D Floating Container Section */}
      <section className="py-12 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <Suspense fallback={null}>
            <FloatingContainer />
          </Suspense>
        </div>
      </section>

      {/* Process Timeline */}
      <ProcessTimeline />

      {/* Why Choose Us Section */}
      <section className="py-24 relative">
        <LogoWatermark className="bottom-20 left-10" size="md" opacity={0.02} />
        
        <div className="container mx-auto px-4">
          <div className={`grid lg:grid-cols-2 gap-16 items-center ${isRTL ? "lg:grid-flow-dense" : ""}`}>
            <ScrollReveal direction={isRTL ? "right" : "left"} className={isRTL ? "lg:col-start-2" : ""}>
              <div className={isRTL ? "text-right" : ""}>
                <span className="text-primary font-medium text-sm uppercase tracking-wider">{t("whyUs.sectionLabel")}</span>
                <h2 className="text-3xl md:text-5xl font-bold text-foreground mt-4 mb-6">
                  {t("whyUs.sectionTitle")}
                </h2>
                <p className="text-muted-foreground mb-8">
                  {t("whyUs.sectionSubtitle")}
                </p>

                <div className="grid sm:grid-cols-2 gap-6">
                  {whyChooseUs.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <Card3D key={index} intensity={8}>
                        <div className={`flex gap-4 p-4 rounded-xl bg-card/50 border border-border hover:border-primary/30 transition-all ${isRTL ? "flex-row-reverse text-right" : ""}`}>
                          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                            <Icon className="w-6 h-6 text-primary" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-1">{t(`whyUs.${item.key}.title`)}</h4>
                            <p className="text-sm text-muted-foreground">{t(`whyUs.${item.key}.desc`)}</p>
                          </div>
                        </div>
                      </Card3D>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>

            {/* Certifications */}
            <ScrollReveal direction={isRTL ? "left" : "right"} delay={200} className={`relative ${isRTL ? "lg:col-start-1" : ""}`}>
              <div className="bg-card rounded-2xl p-8 border border-border card-glow-hover">
                <h3 className={`text-2xl font-bold text-foreground mb-8 ${isRTL ? "text-right" : ""}`}>{t("certifications.title")}</h3>
                <div className="space-y-6">
                  {certifications.map((cert, index) => (
                    <div
                      key={index}
                      className={`flex items-center gap-4 p-4 rounded-xl bg-secondary border border-border hover:border-primary/50 transition-all hover-lift ${isRTL ? "flex-row-reverse" : ""}`}
                    >
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <Check className="w-6 h-6 text-primary" />
                      </div>
                      <div className={isRTL ? "text-right" : ""}>
                        <h4 className="font-semibold text-foreground">{cert.name}</h4>
                        <p className="text-sm text-muted-foreground">{t(cert.descKey)}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Link
                  to="/certifications"
                  className={`inline-flex items-center gap-2 text-primary font-medium mt-6 hover:gap-3 transition-all link-underline ${isRTL ? "flex-row-reverse" : ""}`}
                >
                  {t("certifications.viewAll")}
                  <ArrowRight className={`w-4 h-4 ${isRTL ? "rotate-180" : ""}`} />
                </Link>
              </div>

              {/* Decorative element */}
              <div className={`absolute -bottom-6 ${isRTL ? "-left-6" : "-right-6"} w-24 h-24 bg-primary/10 rounded-2xl -z-10 animate-float`} />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* Brands Section */}
      <section className="py-24 bg-secondary relative overflow-hidden">
        <div className="container mx-auto px-4">
          <ScrollReveal direction="up">
            <div className={`${isRTL ? "text-right" : "text-center"} mb-12`}>
              <span className="text-primary font-medium text-sm uppercase tracking-wider">{t("brands.sectionLabel")}</span>
              <h2 className="text-3xl md:text-5xl font-bold text-foreground mt-4 mb-6">
                {t("brands.sectionTitle")}
              </h2>
              <p className={`text-muted-foreground max-w-2xl ${isRTL ? "" : "mx-auto"}`}>
                {t("brands.sectionSubtitle")}
              </p>
            </div>
          </ScrollReveal>

          <BrandCarousel />
        </div>
      </section>

      {/* Order Tracking Section */}
      <OrderTracking />

      {/* FAQ Section */}
      <section className="py-24 relative">
        <LogoWatermark className="top-20 right-20" size="md" opacity={0.02} />
        
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <ScrollReveal direction="up">
              <div className={`${isRTL ? "text-right" : "text-center"} mb-12`}>
                <span className="text-primary font-medium text-sm uppercase tracking-wider">{t("faq.sectionLabel")}</span>
                <h2 className="text-3xl md:text-5xl font-bold text-foreground mt-4 mb-6">
                  {t("faq.sectionTitle")}
                </h2>
              </div>
            </ScrollReveal>

            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <ScrollReveal key={index} direction="up" delay={index * 50}>
                  <AccordionItem
                    value={`item-${index}`}
                    className="bg-card rounded-xl border border-border px-6 data-[state=open]:border-primary/50 transition-colors"
                  >
                    <AccordionTrigger className={`text-foreground hover:text-primary py-6 ${isRTL ? "text-right flex-row-reverse" : "text-left"}`}>
                      {t(faq.qKey)}
                    </AccordionTrigger>
                    <AccordionContent className={`text-muted-foreground pb-6 ${isRTL ? "text-right" : ""}`}>
                      {t(faq.aKey)}
                    </AccordionContent>
                  </AccordionItem>
                </ScrollReveal>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-secondary relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent" />
        
        {/* Animated background orbs */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] animate-float" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-zoony-gold/5 rounded-full blur-[80px] animate-float" style={{ animationDelay: "2s" }} />
        
        <div className="container mx-auto px-4 relative z-10">
          <ScrollReveal direction="up">
            <div className={`max-w-3xl mx-auto ${isRTL ? "text-right" : "text-center"}`}>
              {/* Logo in CTA */}
              <img 
                src={logoImage} 
                alt="Zoony Group" 
                className="w-20 h-20 object-contain mx-auto mb-6 animate-float"
                style={{ filter: "drop-shadow(0 0 15px hsl(352, 82%, 47%, 0.3))" }}
              />
              
              <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
                {t("cta.title")}
              </h2>
              <p className="text-lg text-muted-foreground mb-10">
                {t("cta.subtitle")}
              </p>
              <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 ${isRTL ? "sm:flex-row-reverse" : ""}`}>
                <Button asChild size="lg" className="h-14 px-10 bg-primary hover:bg-primary/90 text-primary-foreground text-lg font-semibold glow hover-glow transition-all">
                  <Link to="/contact" className={`flex items-center gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                    {t("cta.getQuote")}
                    <ArrowRight className={`w-5 h-5 ${isRTL ? "rotate-180" : ""}`} />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-14 px-10 border-border hover:bg-card hover:border-primary/50 text-lg transition-all">
                  <a href="tel:+902125551234">{t("cta.callUs")}</a>
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
