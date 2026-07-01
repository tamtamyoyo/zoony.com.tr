import { Check, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ScrollReveal from "@/components/ScrollReveal";
import { useLanguage } from "@/contexts/LanguageContext";
import { Helmet } from "react-helmet-async";

const Pricing = () => {
  const { t, isRTL } = useLanguage();

  const pricingPlans = [
    {
      name: t("pricingPage.plans.basic.name"),
      target: t("pricingPage.plans.basic.target"),
      price: "$499",
      period: "per project",
      description: t("pricingPage.plans.basic.desc"),
      features: t("pricingPage.plans.basic.features") as unknown as string[],
      highlighted: false,
    },
    {
      name: t("pricingPage.plans.comp.name"),
      target: t("pricingPage.plans.comp.target"),
      price: "$999",
      period: "per project",
      description: t("pricingPage.plans.comp.desc"),
      features: t("pricingPage.plans.comp.features") as unknown as string[],
      highlighted: true,
    },
    {
      name: t("pricingPage.plans.ent.name"),
      target: t("pricingPage.plans.ent.target"),
      price: "Custom",
      period: "contract",
      description: t("pricingPage.plans.ent.desc"),
      features: t("pricingPage.plans.ent.features") as unknown as string[],
      highlighted: false,
    }
  ];

  return (
    <div className="min-h-screen bg-background" dir={isRTL ? "rtl" : "ltr"}>
      <Helmet>
        <title>{t("pricingPage.title")} | Zoony Group</title>
        <meta name="description" content={t("pricingPage.subtitle")} />
      </Helmet>
      
      <Header />
      <WhatsAppButton />

      <section className="pt-24 sm:pt-32 pb-16 sm:pb-20 relative overflow-hidden bg-gradient-to-b from-secondary to-background">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--primary)/0.15),transparent_50%)]" />
        <div className="container mx-auto px-4 relative z-10 text-center max-w-3xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 sm:mb-6">
            {t("pricingPage.title")}
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground px-4 mb-8">
            {t("pricingPage.subtitle")}
          </p>
          <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10">
            <Link to="/pricing-calculator">
              {t("pricingPage.calculatorBtn")} <ArrowRight className={`ml-2 w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
            </Link>
          </Button>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan, idx) => (
              <ScrollReveal key={idx} direction="up" delay={idx * 100}>
                <div className={`relative flex flex-col p-8 rounded-2xl border ${plan.highlighted ? 'border-primary bg-primary/5 shadow-lg shadow-primary/10' : 'border-border bg-card'}`}>
                  {plan.highlighted && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <span className="bg-primary text-primary-foreground text-xs font-bold py-1 px-3 rounded-full uppercase tracking-wider">
                        {t("pricingPage.mostPopular")}
                      </span>
                    </div>
                  )}
                  <div className="mb-6">
                    <p className="text-sm font-semibold text-primary mb-2 uppercase tracking-wide">{plan.target}</p>
                    <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                    <div className="flex items-baseline gap-2 mb-4">
                      <span className="text-4xl font-extrabold">{plan.price}</span>
                      <span className="text-muted-foreground">/{plan.period}</span>
                    </div>
                    <p className="text-muted-foreground text-sm h-10">{plan.description}</p>
                  </div>
                  
                  <div className="flex-1">
                    <ul className="space-y-4 mb-8">
                      {plan.features.map((feature, fIdx) => (
                         <li key={fIdx} className="flex items-start gap-3">
                           <Check className="w-5 h-5 text-primary shrink-0" />
                           <span className="text-sm text-foreground">{feature}</span>
                         </li>
                      ))}
                    </ul>
                  </div>

                  <Button asChild className={`w-full ${plan.highlighted ? 'bg-primary hover:bg-primary/90' : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'}`}>
                    <Link to="/contact">{t("pricingPage.getStarted")}</Link>
                  </Button>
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

export default Pricing;
