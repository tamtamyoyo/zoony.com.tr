import { useEffect, useState } from "react";
import { ExternalLink, Clock, Newspaper, ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ScrollReveal from "@/components/ScrollReveal";
import { useLanguage } from "@/contexts/LanguageContext";
import { Helmet } from "react-helmet-async";
import { supabase } from "@/lib/supabase";
import { Badge } from "@/components/ui/badge";

interface NewsItem {
  id: string;
  source: string;
  title: string;
  summary: string;
  url: string;
  published_at: string;
}

const News = () => {
  const { t, isRTL } = useLanguage();
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const { data, error } = await supabase
          .from('news')
          .select('*')
          .order('published_at', { ascending: false })
          .limit(20);

        if (error) throw error;
        
        if (data && data.length > 0) {
          setNews(data);
        } else {
          // Mock data if table is empty
          setNews([
            {
              id: '1',
              source: "Reuters Logistics",
              title: "Turkey's Export Volume Hits Record High Amid Global Shifts",
              summary: "Turkish manufacturing centers see unprecedented growth as European buyers shift sourcing strategies closer to home.",
              url: "#",
              published_at: new Date().toISOString()
            },
            {
              id: '2',
              source: "Global Trade Weekly",
              title: "New Customs Policies Accelerate Port Operations in Istanbul",
              summary: "Digital integrations at Ambarli port reduce clearance times by 40%, benefiting major logistics hubs.",
              url: "#",
              published_at: new Date(Date.now() - 172800000).toISOString() // 2 days ago
            }
          ]);
        }
      } catch (err) {
        console.warn("DB Error, falling back to mock news", err);
        setNews([
          {
            id: '1',
            source: "Reuters Logistics",
            title: "Turkey's Export Volume Hits Record High Amid Global Shifts",
            summary: "Turkish manufacturing centers see unprecedented growth as European buyers shift sourcing strategies closer to home.",
            url: "#",
            published_at: new Date().toISOString()
          },
          {
            id: '2',
            source: "Global Trade Weekly",
            title: "New Customs Policies Accelerate Port Operations in Istanbul",
            summary: "Digital integrations at Ambarli port reduce clearance times by 40%, benefiting major logistics hubs.",
            url: "#",
            published_at: new Date(Date.now() - 172800000).toISOString()
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  return (
    <div className="min-h-screen bg-background" dir={isRTL ? "rtl" : "ltr"}>
      <Helmet>
        <title>{t("newsPage.title")} | Zoony Group</title>
        <meta name="description" content={t("newsPage.subtitle")} />
      </Helmet>
      
      <Header />
      <WhatsAppButton />

      <section className="pt-32 sm:pt-40 pb-16 relative overflow-hidden bg-gradient-to-b from-secondary to-background">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--primary)/0.15),transparent_60%)]" />
        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
          <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 backdrop-blur-md">
            {t("newsPage.badge")}
          </Badge>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-foreground mb-6 leading-tight">
            {t("newsPage.title")}
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground">
            {t("newsPage.subtitle")}
          </p>
        </div>
      </section>

      <section className="py-16 pb-24">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid gap-6">
            {loading ? (
              [1, 2, 3].map(n => (
                <div key={n} className="h-40 rounded-3xl bg-secondary animate-pulse border border-border" />
              ))
            ) : news.length === 0 ? (
              <div className="py-20 text-center text-muted-foreground border-2 border-dashed border-border rounded-3xl">
                <Newspaper className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>{t("newsPage.noNews")}</p>
              </div>
            ) : (
              news.map((item, idx) => (
                <ScrollReveal key={item.id} direction="up" delay={idx * 50}>
                  <a 
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group block bg-card/60 backdrop-blur-md border border-border rounded-3xl p-6 sm:p-8 hover:border-primary/50 transition-all hover:shadow-2xl hover:-translate-y-1"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                          <Newspaper className="w-5 h-5" />
                        </div>
                        <span className="font-bold text-foreground tracking-widest uppercase text-xs">
                          {item.source}
                        </span>
                      </div>
                      <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground uppercase tracking-widest">
                        <Clock className="w-3.5 h-3.5" /> 
                        {new Date(item.published_at).toLocaleDateString()}
                      </span>
                    </div>
                    
                    <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors leading-snug">
                      {item.title}
                    </h3>
                    
                    <p className="text-muted-foreground line-clamp-2 leading-relaxed mb-6">
                      {item.summary}
                    </p>
                    
                    <div className="flex items-center text-primary font-bold text-sm uppercase tracking-widest">
                      {t("newsPage.readSource")} <ArrowRight className={`w-4 h-4 group-hover:translate-x-1 transition-transform ${isRTL ? 'ml-2 rotate-180' : 'ml-2'}`} />
                    </div>
                  </a>
                </ScrollReveal>
              ))
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default News;
