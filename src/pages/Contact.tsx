import { useState } from "react";
import { Mail, Phone, MapPin, Send, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ScrollReveal from "@/components/ScrollReveal";
import Card3D from "@/components/Card3D";
import LogoWatermark from "@/components/LogoWatermark";
import { useLanguage } from "@/contexts/LanguageContext";
import { Helmet } from "react-helmet-async";
import { supabase } from "@/lib/supabase";
import logoImage from "@/assets/zoony-logo.png";

const Contact = () => {
  const { toast } = useToast();
  const { t, isRTL } = useLanguage();
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", company: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Client-side validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast({
        title: t("contact.error.title"),
        description: t("contact.error.invalidEmail"),
        variant: "destructive"
      });
      return;
    }

    if (formData.phone && !/^[+]?[\d\s()-]{7,20}$/.test(formData.phone)) {
      toast({
        title: t("contact.error.title"),
        description: t("contact.error.invalidPhone"),
        variant: "destructive"
      });
      return;
    }

    try {
      const { error } = await supabase
        .from('contact_messages')
        .insert([formData]);

      if (error) throw error;

      toast({ 
        title: t("contact.success.title"), 
        description: t("contact.success.desc") 
      });
      setFormData({ name: "", email: "", phone: "", company: "", message: "" });
    } catch (err) {
      console.error("Error sending message:", err);
      toast({
        title: t("contact.error.title"),
        description: t("contact.error.sendFailed"),
        variant: "destructive"
      });
    }
  };

  const contactInfo = [
    { icon: MapPin, labelKey: "contact.info.address.label", value: "Istanbul, Turkey" },
    { icon: Phone, labelKey: "contact.info.phone.label", value: "+90 212 555 1234", href: "tel:+902125551234" },
    { icon: Mail, labelKey: "contact.info.email.label", value: "info@zoony.com.tr", href: "mailto:info@zoony.com.tr" },
  ];

  return (
    <div className="min-h-screen bg-background" dir={isRTL ? "rtl" : "ltr"}>
      <Helmet>
        <title>{t("contact.title")} | Zoony Group</title>
        <meta name="description" content={t("contact.subtitle")} />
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
                {t("contact.badge")}
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-foreground mt-3 sm:mt-4 mb-4 sm:mb-6">
                {t("contact.title")}
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground px-2">
                {t("contact.subtitle")}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-12 sm:py-24">
        <div className="container mx-auto px-4">
          <div className={`grid lg:grid-cols-2 gap-8 sm:gap-16 ${isRTL ? "lg:grid-flow-dense" : ""}`}>
            {/* Contact Form */}
            <ScrollReveal direction={isRTL ? "right" : "left"} className={isRTL ? "lg:col-start-2" : ""}>
              <Card3D intensity={5}>
                <div className={`bg-card rounded-2xl p-5 sm:p-8 border border-border ${isRTL ? "text-right" : ""}`}>
                  <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4 sm:mb-6">{t("contact.form.title")}</h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">{t("contact.form.name")}</label>
                        <Input 
                          placeholder={t("contact.form.namePlaceholder")} 
                          value={formData.name} 
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
                          required 
                          className="bg-secondary border-border focus:border-primary transition-colors" 
                          dir={isRTL ? "rtl" : "ltr"}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">{t("contact.form.email")}</label>
                        <Input 
                          type="email" 
                          placeholder={t("contact.form.emailPlaceholder")} 
                          value={formData.email} 
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })} 
                          required 
                          className="bg-secondary border-border focus:border-primary transition-colors" 
                          dir="ltr"
                        />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">{t("contact.form.phone")}</label>
                        <Input 
                          placeholder={t("contact.form.phonePlaceholder")} 
                          value={formData.phone} 
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })} 
                          className="bg-secondary border-border focus:border-primary transition-colors" 
                          dir="ltr"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">{t("contact.form.company")}</label>
                        <Input 
                          placeholder={t("contact.form.companyPlaceholder")} 
                          value={formData.company} 
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })} 
                          className="bg-secondary border-border focus:border-primary transition-colors" 
                          dir={isRTL ? "rtl" : "ltr"}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">{t("contact.form.message")}</label>
                      <Textarea 
                        placeholder={t("contact.form.messagePlaceholder")} 
                        value={formData.message} 
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })} 
                        required 
                        rows={5} 
                        className="bg-secondary border-border focus:border-primary transition-colors" 
                        dir={isRTL ? "rtl" : "ltr"}
                      />
                    </div>
                    <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 glow hover-glow transition-all">
                      <Send className={`w-4 h-4 ${isRTL ? "ml-2" : "mr-2"}`} /> {t("contact.form.submit")}
                    </Button>
                  </form>
                </div>
              </Card3D>
            </ScrollReveal>

            {/* Contact Info */}
            <ScrollReveal direction={isRTL ? "left" : "right"} delay={200} className={`space-y-8 ${isRTL ? "lg:col-start-1 text-right" : ""}`}>
              <div>
                {/* Logo */}
                <div className={`flex items-center gap-4 mb-8 ${isRTL ? "flex-row-reverse" : ""}`}>
                  <img 
                    src={logoImage} 
                    alt="Zoony Group" 
                    className="w-16 h-16 object-contain"
                    style={{ filter: "drop-shadow(0 0 15px hsl(352, 82%, 47%, 0.3))" }}
                  />
                </div>
                
                <h2 className="text-2xl font-bold text-foreground mb-6">{t("contact.info.title")}</h2>
                <div className="space-y-6">
                  {contactInfo.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <div key={index} className={`flex items-center gap-4 ${isRTL ? "flex-row-reverse" : ""}`}>
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">{t(item.labelKey)}</p>
                          {item.href ? (
                            <a href={item.href} className="text-foreground font-medium hover:text-primary transition-colors">{item.value}</a>
                          ) : (
                            <p className="text-foreground font-medium">{item.value}</p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <Card3D intensity={8}>
                <div className={`bg-card rounded-2xl p-6 border border-border ${isRTL ? "text-right" : ""}`}>
                  <div className={`flex items-center gap-3 mb-4 ${isRTL ? "flex-row-reverse" : ""}`}>
                    <Clock className="w-5 h-5 text-primary" />
                    <h3 className="font-semibold text-foreground">{t("contact.hours.title")}</h3>
                  </div>
                  <p className="text-muted-foreground text-sm">{t("contact.hours.weekdays")}</p>
                  <p className="text-muted-foreground text-sm">{t("contact.hours.saturday")}</p>
                </div>
              </Card3D>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
