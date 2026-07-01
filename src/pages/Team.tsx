import { Linkedin, Mail, Twitter } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ScrollReveal from "@/components/ScrollReveal";
import { useLanguage } from "@/contexts/LanguageContext";
import { Helmet } from "react-helmet-async";
import { Badge } from "@/components/ui/badge";

const Team = () => {
  const { t, isRTL } = useLanguage();

  const teamMembers = [
    {
      id: 1,
      name: "Ahmet Yılmaz",
      role: t("teamPage.roles.ceo"),
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400",
      bio: t("teamPage.bios.ceo"),
    },
    {
      id: 2,
      name: "Leyla Kaya",
      role: t("teamPage.roles.logistics"),
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400",
      bio: t("teamPage.bios.logistics"),
    },
    {
      id: 3,
      name: "Mehmet Demir",
      role: t("teamPage.roles.sourcing"),
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400",
      bio: t("teamPage.bios.sourcing"),
    },
    {
      id: 4,
      name: "Ayşe Çelik",
      role: t("teamPage.roles.quality"),
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400",
      bio: t("teamPage.bios.quality"),
    },
    {
      id: 5,
      name: "Caner Aydın",
      role: t("teamPage.roles.customs"),
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
      bio: t("teamPage.bios.customs"),
    },
    {
      id: 6,
      name: "Elif Öztürk",
      role: t("teamPage.roles.relations"),
      image: "https://images.unsplash.com/photo-1598550874175-4d0ef43ce416?w=400",
      bio: t("teamPage.bios.relations"),
    }
  ];

  return (
    <div className="min-h-screen bg-background" dir={isRTL ? "rtl" : "ltr"}>
      <Helmet>
        <title>{t("teamPage.title")} | Zoony Group</title>
        <meta name="description" content={t("teamPage.subtitle")} />
      </Helmet>
      
      <Header />
      <WhatsAppButton />

      <section className="pt-24 sm:pt-32 pb-16 relative overflow-hidden bg-gradient-to-b from-secondary to-background">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--primary)/0.15),transparent_50%)]" />
        <div className="container mx-auto px-4 relative z-10 text-center max-w-3xl">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            {t("teamPage.badge")}
          </Badge>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 sm:mb-6">
            {t("teamPage.title")}
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground px-4">
            {t("teamPage.subtitle")}
          </p>
        </div>
      </section>

      <section className="py-16 pb-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, idx) => (
              <ScrollReveal key={idx} direction="up" delay={idx * 100}>
                <div className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/50 transition-all hover:-translate-y-1">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6 pt-20">
                      <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
                      <p className="text-primary-foreground/90 text-sm font-medium">{member.role}</p>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-muted-foreground text-sm mb-6 line-clamp-3">
                      {member.bio}
                    </p>
                    <div className="flex gap-4">
                      <a href="#" className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors">
                        <Linkedin className="w-4 h-4" />
                      </a>
                      <a href="#" className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors">
                        <Twitter className="w-4 h-4" />
                      </a>
                      <a href="#" className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors">
                        <Mail className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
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

export default Team;
