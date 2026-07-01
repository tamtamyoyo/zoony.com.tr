import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useLanguage } from "@/contexts/LanguageContext";
import { Badge } from "@/components/ui/badge";
import { Helmet } from "react-helmet-async";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FAQItem {
  id: string;
  category: string;
  qKey: string;
  defaultQ: string;
  defaultA: string;
}

const faqData: FAQItem[] = [
  {
    id: "shipping",
    category: "Logistics",
    qKey: "faq.questions.shipping",
    defaultQ: "What shipping methods do you offer?",
    defaultA: "We offer comprehensive shipping solutions including air freight, sea freight, land transport, and multi-modal combinations. Our team will recommend the most cost-effective and time-efficient option based on your specific requirements.",
  },
  {
    id: "tracking",
    category: "Logistics",
    qKey: "faq.questions.tracking",
    defaultQ: "How can I track my shipment?",
    defaultA: "You can track your shipment in real-time using our online tracking system. Simply enter your tracking ID on our website or contact our customer service team for updates.",
  },
  {
    id: "customs",
    category: "Customs",
    qKey: "faq.questions.customs",
    defaultQ: "What are your customs clearance services?",
    defaultA: "We handle all aspects of customs clearance including documentation preparation, tariff classification, duty calculation, and regulatory compliance. Our experts ensure smooth and efficient clearance at all ports.",
  },
  {
    id: "insurance",
    category: "Logistics",
    qKey: "faq.questions.insurance",
    defaultQ: "Do you provide insurance for shipments?",
    defaultA: "Yes, we offer comprehensive cargo insurance options to protect your goods during transit. Coverage can be customized based on the value and nature of your shipment.",
  },
  {
    id: "inspection",
    category: "Quality Control",
    qKey: "faq.questions.inspection",
    defaultQ: "What quality inspection services do you offer?",
    defaultA: "Our inspection services include pre-shipment inspection, during production inspection, container loading supervision, and factory audits. We provide detailed reports with photos and measurements.",
  },
  {
    id: "sourcing_1",
    category: "Sourcing",
    qKey: "faq.questions.sourcing_1",
    defaultQ: "How do you verify your Turkish suppliers?",
    defaultA: "We conduct rigorous background checks, verify their business licenses, perform on-site factory audits, and review their exporting history before adding them to our trusted network.",
  },
  {
    id: "sourcing_2",
    category: "Sourcing",
    qKey: "faq.questions.sourcing_2",
    defaultQ: "What is the minimum order quantity (MOQ)?",
    defaultA: "MOQs vary depending on the product category and the specific manufacturer. Our team negotiates on your behalf to secure the best possible MOQ for your business needs.",
  }
];

const FAQ = () => {
  const { t, isRTL } = useLanguage();

  const getTranslationObj = (key: string) => {
    // Attempt to get the sub-keys if possible
    const qLabel = t(`${key}.q`);
    const aLabel = t(`${key}.a`);
    return { q: qLabel, a: aLabel };
  };

  return (
    <div className="min-h-screen bg-background" dir={isRTL ? "rtl" : "ltr"}>
      <Helmet>
        <title>{t("faqPage.title")} | Zoony Group</title>
        <meta name="description" content={t("faqPage.subtitle")} />
      </Helmet>
      
      <Header />

      <section className="pt-24 sm:pt-32 pb-12 sm:pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--primary)/0.15),transparent_50%)]" />
        <div className="container mx-auto px-4 relative z-10 text-center max-w-3xl">
          <Badge className="mb-4 sm:mb-6 bg-primary/10 text-primary border-primary/20">
            {t('faqPage.badge')}
          </Badge>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 sm:mb-6">
            {t('faqPage.title')}
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground px-4">
            {t('faqPage.subtitle')}
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqData.map((item, index) => {
              const trans = getTranslationObj(item.qKey);
              const qString = trans.q !== `${item.qKey}.q` ? trans.q : item.defaultQ;
              const aString = trans.a !== `${item.qKey}.a` ? trans.a : item.defaultA;
              
              return (
                <AccordionItem key={index} value={`item-${index}`} className="bg-card border border-border px-6 py-2 rounded-xl">
                  <AccordionTrigger className={`text-left hover:no-underline font-semibold text-lg ${isRTL ? "flex-row-reverse" : ""}`}>
                    {qString}
                  </AccordionTrigger>
                  <AccordionContent className={`text-muted-foreground leading-relaxed ${isRTL ? "text-right" : "text-left"}`}>
                    {aString}
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default FAQ;
