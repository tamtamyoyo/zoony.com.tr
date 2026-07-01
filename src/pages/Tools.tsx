import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import SEO from "@/components/SEO";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  ExternalLink,
  DollarSign,
  Calculator,
  Ship,
  Package,
  RefreshCw,
  TrendingUp,
  Clock,
  Globe,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Coins,
  Scale,
  Container,
  Box,
  Truck
} from "lucide-react";

const Tools = () => {
  const { isRTL, t } = useLanguage();

  const tools = [
    {
      id: 'currency',
      icon: DollarSign,
      title: t("toolsPage.currency.title"),
      desc: t("toolsPage.currency.desc"),
      link: '#', // Placeholder
      gradient: 'from-emerald-500 to-teal-500',
      features: [
        isRTL ? "تحديثات حية" : "Live updates",
        isRTL ? "تاريخ الأسعار" : "Price history"
      ],
      stats: [
        { value: '30+', label: isRTL ? "عملات" : "Currencies" }
      ]
    },
    {
      id: 'tracking',
      icon: Package,
      title: t("toolsPage.tracking.title"),
      desc: t("toolsPage.tracking.desc"),
      link: '/portal',
      isInternal: true,
      gradient: 'from-amber-500 to-orange-500',
      features: [
        isRTL ? "تتبع حي" : "Live tracking",
        isRTL ? "تحديثات فورية" : "Instant updates"
      ],
      stats: [
        { value: '99%', label: isRTL ? "دقة" : "Accuracy" }
      ]
    },
    {
      id: 'pricing-calculator',
      icon: Coins,
      title: t("toolsPage.pricing.title"),
      desc: t("toolsPage.pricing.desc"),
      link: '/pricing-calculator',
      isInternal: true,
      gradient: 'from-purple-500 to-pink-500',
      features: [
        isRTL ? "حساب سريع" : "Fast calculation",
        isRTL ? "أسعار دقيقة" : "Accurate pricing"
      ],
      stats: [
        { value: '4', label: isRTL ? "مستويات" : "Tiers" }
      ]
    },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col" dir={isRTL ? "rtl" : "ltr"}>
      <SEO
        title={t("toolsPage.title")}
        description={t("toolsPage.subtitle")}
      />
      <Header />

      <main className="flex-1 pt-32 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              {t("toolsPage.title")}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              {t("toolsPage.subtitle")}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {tools.map((tool) => (
              <div
                key={tool.id}
                className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all"
              >
                <div className={`h-2 bg-gradient-to-r ${tool.gradient}`} />
                <div className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`p-4 rounded-lg bg-gradient-to-br ${tool.gradient} text-white flex-shrink-0`}>
                      <tool.icon className="w-8 h-8" />
                    </div>
                    <h2 className="text-2xl font-bold text-foreground">
                      {tool.title}
                    </h2>
                  </div>
                  <p className="text-muted-foreground mb-6 line-clamp-2">
                    {tool.desc}
                  </p>

                  <div className="space-y-2 mb-6">
                    {tool.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-primary" />
                        <span className="text-sm text-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {tool.isInternal ? (
                    <Link
                      to={tool.link}
                      className="inline-flex w-full justify-center items-center gap-2 bg-primary text-primary-foreground py-3 px-4 rounded-lg font-medium hover:bg-primary/90 transition-colors"
                    >
                      <Calculator className="w-4 h-4" />
                      {t("toolsPage.useTool")}
                      {isRTL ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                    </Link>
                  ) : (
                    <a
                      href={tool.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full justify-center items-center gap-2 bg-primary text-primary-foreground py-3 px-4 rounded-lg font-medium hover:bg-primary/90 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      {t("toolsPage.useTool")}
                      {isRTL ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Tools;
