import { Check, Shield } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ScrollReveal from "@/components/ScrollReveal";
import Card3D from "@/components/Card3D";
import LogoWatermark from "@/components/LogoWatermark";
import { useLanguage } from "@/contexts/LanguageContext";

const Certifications = () => {
  const { t, isRTL } = useLanguage();

  const certifications = [
    { 
      name: "ISO 9001:2015", 
      descKey: "certificationsPage.iso9001.desc", 
      detailsKey: "certificationsPage.iso9001.details" 
    },
    { 
      name: "ISO 14001:2015", 
      descKey: "certificationsPage.iso14001.desc", 
      detailsKey: "certificationsPage.iso14001.details" 
    },
    { 
      name: "ISO 45001:2018", 
      descKey: "certificationsPage.iso45001.desc", 
      detailsKey: "certificationsPage.iso45001.details" 
    },
  ];

  return (
    <div className="min-h-screen bg-background" dir={isRTL ? "rtl" : "ltr"}>
      <Helmet>
        <title>{t("certificationsPage.title")} | Zoony Group</title>
        <meta name="description" content={t("certificationsPage.subtitle")} />
      </Helmet>
      <Header />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="pt-24 sm:pt-32 pb-12 sm:pb-20 bg-secondary relative overflow-hidden">
        <LogoWatermark className="top-20 right-10 hidden sm:block" size="xl" opacity={0.03} />
        
        <div className="container mx-auto px-4">
          <ScrollReveal direction="up">
            <div className={`text-center max-w-3xl mx-auto ${isRTL ? "text-right" : ""}`}>
              <span className="text-primary font-medium text-xs sm:text-sm uppercase tracking-wider">
                {t("certificationsPage.badge")}
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-foreground mt-3 sm:mt-4 mb-4 sm:mb-6">
                {t("certificationsPage.title")}
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground px-2">
                {t("certificationsPage.subtitle")}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Certifications List */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto grid gap-8">
            {certifications.map((cert, index) => (
              <ScrollReveal key={index} direction="up" delay={index * 100}>
                <Card3D intensity={8}>
                  <div className={`bg-card rounded-2xl p-4 sm:p-6 md:p-8 border border-border hover:border-primary/50 transition-colors ${isRTL ? "text-right" : ""}`}>
                    <div className={`flex flex-col sm:flex-row items-start gap-4 sm:gap-6 ${isRTL ? "sm:flex-row-reverse" : ""}`}>
                      <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 ${isRTL ? "self-end sm:self-start" : ""}`}>
                        <Shield className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
                      </div>
                      <div className="flex-1 w-full">
                        <div className={`flex items-start justify-between gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
                          <div className="flex-1">
                            <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-2">{cert.name}</h3>
                            <p className="text-primary font-medium mb-2 sm:mb-3 text-sm sm:text-base">{t(cert.descKey)}</p>
                            <p className="text-muted-foreground text-sm sm:text-base">{t(cert.detailsKey)}</p>
                          </div>
                          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                            <Check className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card3D>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Certifications;
