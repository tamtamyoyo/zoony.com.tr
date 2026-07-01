import { useState } from "react";
import { Link } from "react-router-dom";
import { Calculator, ArrowRight, PackageOpen, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ScrollReveal from "@/components/ScrollReveal";
import { useLanguage } from "@/contexts/LanguageContext";
import { Helmet } from "react-helmet-async";
import { Badge } from "@/components/ui/badge";

const PricingCalculator = () => {
  const { isRTL, t } = useLanguage();
  const [weight, setWeight] = useState<string>("");
  const [volume, setVolume] = useState<string>("");
  const [estimatedCost, setEstimatedCost] = useState<number | null>(null);

  const handleCalculate = () => {
    const w = parseFloat(weight) || 0;
    const v = parseFloat(volume) || 0;
    // Simple dummy formula for shipping estimate
    const cost = (w * 2.5) + (v * 45); 
    setEstimatedCost(cost > 0 ? parseFloat(cost.toFixed(2)) : 0);
  };

  return (
    <div className="min-h-screen bg-background" dir={isRTL ? "rtl" : "ltr"}>
      <Helmet>
        <title>{t("pricingCalculator.pageTitle")} | Zoony Group</title>
        <meta name="description" content={t("pricingCalculator.subtitle")} />
      </Helmet>
      
      <Header />
      <WhatsAppButton />

      <section className="pt-24 sm:pt-32 pb-16 relative overflow-hidden bg-gradient-to-b from-secondary to-background">
        <div className="container mx-auto px-4 relative z-10 text-center max-w-2xl">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            {t("pricingCalculator.badge")}
          </Badge>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 sm:mb-6">
            {t("pricingCalculator.title")} <span className="text-primary">{t("pricingCalculator.titleHighlight")}</span>
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground">
            {t("pricingCalculator.subtitle")}
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <ScrollReveal direction="up">
            <div className="max-w-xl mx-auto bg-card border border-border p-6 sm:p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Calculator className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">{t("pricingCalculator.formTitle")}</h2>
              </div>
              
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5 flex items-center gap-2">
                    <Truck className="w-4 h-4 text-muted-foreground" /> {t("pricingCalculator.weightLabel")}
                  </label>
                  <Input 
                    type="number" 
                    placeholder="E.g. 500" 
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5 flex items-center gap-2">
                    <PackageOpen className="w-4 h-4 text-muted-foreground" /> {t("pricingCalculator.volumeLabel")}
                  </label>
                  <Input 
                    type="number" 
                    placeholder="E.g. 2.5" 
                    value={volume}
                    onChange={(e) => setVolume(e.target.value)}
                  />
                </div>
                
                <Button onClick={handleCalculate} className="w-full bg-primary hover:bg-primary/90 mt-4 h-12 text-lg font-medium">
                  {t("pricingCalculator.calculate")}
                </Button>
              </div>

              {estimatedCost !== null && (
                <div className="mt-8 p-6 bg-secondary rounded-xl border border-border text-center">
                  <p className="text-sm font-semibold text-muted-foreground mb-2 uppercase tracking-wide">{t("pricingCalculator.result")}</p>
                  <div className="text-4xl font-black text-primary">${estimatedCost}</div>
                  <p className="text-xs text-muted-foreground mt-3">
                    {t("pricingCalculator.disclaimer")}
                  </p>
                  <Button asChild className="w-full mt-6 bg-foreground text-background hover:bg-foreground/90">
                    <Link to="/contact" className="flex items-center justify-center gap-2">
                      {t("pricingCalculator.getQuote")} <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
                    </Link>
                  </Button>
                </div>
              )}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PricingCalculator;
