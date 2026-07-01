import { Target, Eye, Users, Globe, TrendingUp, Award } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import AnimatedCounter from "@/components/AnimatedCounter";
import ScrollReveal from "@/components/ScrollReveal";
import Card3D from "@/components/Card3D";
import LogoWatermark from "@/components/LogoWatermark";
import { useLanguage } from "@/contexts/LanguageContext";
import logoImage from "@/assets/zoony-logo.png";

const About = () => {
  const { t, isRTL } = useLanguage();

  const values = [
    { icon: Award, titleKey: "about.values.excellence.title", descKey: "about.values.excellence.desc" },
    { icon: Users, titleKey: "about.values.integrity.title", descKey: "about.values.integrity.desc" },
    { icon: TrendingUp, titleKey: "about.values.innovation.title", descKey: "about.values.innovation.desc" },
    { icon: Globe, titleKey: "about.values.globalReach.title", descKey: "about.values.globalReach.desc" },
  ];

  const stats = [
    { value: 15, suffix: "+", labelKey: "stats.yearsExperience" },
    { value: 50, suffix: "+", labelKey: "about.stats.countries" },
    { value: 500, suffix: "+", labelKey: "about.stats.teamMembers" },
    { value: 10000, suffix: "+", labelKey: "about.stats.shipments" },
  ];

  return (
    <div className="min-h-screen bg-background" dir={isRTL ? "rtl" : "ltr"}>
      <Helmet>
        <title>{t("about.title")} | Zoony Group</title>
        <meta name="description" content={t("about.subtitle")} />
      </Helmet>
      <Header />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="pt-24 sm:pt-32 pb-12 sm:pb-20 bg-secondary relative overflow-hidden">
        <LogoWatermark className="top-20 right-20 hidden sm:block" size="xl" opacity={0.03} />
        
        <div className="container mx-auto px-4">
          <ScrollReveal direction="up">
            <div className={`text-center max-w-3xl mx-auto ${isRTL ? "text-right" : ""}`}>
              <span className="text-primary font-medium text-xs sm:text-sm uppercase tracking-wider">
                {t("about.badge")}
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-foreground mt-3 sm:mt-4 mb-4 sm:mb-6">
                {t("about.title")}
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground px-2">
                {t("about.subtitle")}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className={`grid lg:grid-cols-2 gap-16 items-center ${isRTL ? "lg:grid-flow-dense" : ""}`}>
            <ScrollReveal direction={isRTL ? "right" : "left"} className={isRTL ? "lg:col-start-2" : ""}>
              <div className={isRTL ? "text-right" : ""}>
                {/* Logo prominent display */}
                <div className={`flex flex-wrap items-center gap-3 sm:gap-4 mb-6 sm:mb-8 ${isRTL ? "flex-row-reverse" : ""}`}>
                  <img 
                    src={logoImage} 
                    alt="Zoony Group" 
                    className="w-12 h-12 sm:w-16 sm:h-16 object-contain"
                    style={{ filter: "drop-shadow(0 0 15px hsl(352, 82%, 47%, 0.3))" }}
                  />
                  <div className="h-10 sm:h-12 w-px bg-border hidden xs:block" />
                  <span className="text-xl sm:text-2xl font-bold text-foreground">Zoony Group</span>
                </div>
                
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                  {t("about.mission.title")}
                </h2>
                <p className="text-muted-foreground mb-6 text-lg">
                  {t("about.mission.desc")}
                </p>
                
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 mt-12">
                  {t("about.vision.title")}
                </h2>
                <p className="text-muted-foreground text-lg">
                  {t("about.vision.desc")}
                </p>
              </div>
            </ScrollReveal>
            
            <ScrollReveal direction={isRTL ? "left" : "right"} delay={200} className={isRTL ? "lg:col-start-1" : ""}>
              <div className="grid grid-cols-1 xs:grid-cols-2 gap-4 sm:gap-6">
                {values.map((value, index) => {
                  const Icon = value.icon;
                  return (
                    <Card3D key={index} intensity={10}>
                      <div className={`bg-card rounded-xl p-4 sm:p-6 border border-border hover:border-primary/50 transition-all h-full ${isRTL ? "text-right" : ""}`}>
                        <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-3 sm:mb-4 ${isRTL ? "mr-0 ml-auto" : ""}`}>
                          <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                        </div>
                        <h4 className="font-semibold text-foreground mb-1.5 sm:mb-2 text-sm sm:text-base">{t(value.titleKey)}</h4>
                        <p className="text-xs sm:text-sm text-muted-foreground">{t(value.descKey)}</p>
                      </div>
                    </Card3D>
                  );
                })}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <ScrollReveal key={index} direction="up" delay={index * 100}>
                <div className="text-center group">
                  <div className="text-3xl md:text-4xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-sm text-muted-foreground">{t(stat.labelKey)}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
