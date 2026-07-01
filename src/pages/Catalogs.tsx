import { useEffect, useState } from "react";
import { Download, BookOpen, ExternalLink, FileText } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ScrollReveal from "@/components/ScrollReveal";
import { useLanguage } from "@/contexts/LanguageContext";
import { Helmet } from "react-helmet-async";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
interface CatalogItem {
  id: string;
  title: string;
  description: string;
  file_url: string;
  cover_image_url: string | null;
}

const Catalogs = () => {
  const { t, language, isRTL } = useLanguage();
  const [catalogs, setCatalogs] = useState<CatalogItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCatalogs = async () => {
      try {
        const { data, error } = await supabase
          .from('catalogs')
          .select('*')
          .order('title', { ascending: true });

        if (error) {
          console.error("Error fetching catalogs:", error);
          // If no db, gracefully fallback
          throw error;
        }
        
        if (data) {
          setCatalogs(data);
        }
      } catch (err) {
        // Mock fallback if DB isn't configured yet
        console.warn("Falling back to local mock data because Supabase isn't connected yet.");
        setCatalogs([
          {
            id: '1',
            title: 'Turkish Textile & Garments 2026',
            description: 'Comprehensive overview of wholesale manufacturers for cotton, silk, and finished clothing lines in Istanbul and Bursa.',
            file_url: '#',
            cover_image_url: 'https://images.unsplash.com/photo-1558769132-cb1fac08ce84?w=800&q=80',
          },
          {
            id: '2',
            title: 'Heavy Machinery & Tools',
            description: 'Premium construction and manufacturing equipment export catalog, featuring ISO certified machinery.',
            file_url: '#',
            cover_image_url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80',
          },
          {
            id: '3',
            title: 'Premium Home Furniture',
            description: 'Modern and classical Turkish furniture designs ready for container shipping.',
            file_url: '#',
            cover_image_url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
          }
        ]);
        toast.error("Database not connected. Viewing preview catalogs.");
      } finally {
        setLoading(false);
      }
    };

    fetchCatalogs();
  }, []);

  return (
    <div className="min-h-screen bg-background" dir={isRTL ? "rtl" : "ltr"}>
      <Helmet>
        <title>{t("catalogsPage.title")} | Zoony Group</title>
        <meta name="description" content={t("catalogsPage.subtitle")} />
      </Helmet>
      
      <Header />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="pt-32 sm:pt-40 pb-16 relative overflow-hidden bg-gradient-to-b from-secondary to-background">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--primary)/0.15),transparent_60%)]" />
        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
          <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 backdrop-blur-md">
            {t("catalogsPage.badge")}
          </Badge>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-foreground mb-6 leading-tight">
            {t("catalogsPage.title")}
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground">
            {t("catalogsPage.subtitle")}
          </p>
        </div>
      </section>

      <section className="py-16 pb-24">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map(n => (
                <div key={n} className="h-[400px] rounded-[2.5rem] bg-secondary animate-pulse border border-border" />
              ))}
            </div>
          ) : catalogs.length === 0 ? (
            <div className="py-20 text-center text-muted-foreground">
              <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>{t("catalogsPage.noCatalogs")}</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {catalogs.map((catalog, idx) => (
                <ScrollReveal key={catalog.id} direction="up" delay={idx * 100}>
                  <div className="group bg-card/60 backdrop-blur-2xl border border-white/5 rounded-[2.5rem] overflow-hidden hover:border-primary/50 transition-all hover:shadow-2xl hover:-translate-y-2 flex flex-col h-full shadow-lg">
                    {/* Catalog Image */}
                    <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                      {catalog.cover_image_url ? (
                        <img 
                          src={catalog.cover_image_url} 
                          alt={catalog.title} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                      ) : (
                        <div className="flex items-center justify-center w-full h-full opacity-20">
                          <BookOpen className="w-16 h-16" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    </div>
                    
                    {/* Text Details */}
                    <div className="p-8 flex-1 flex flex-col">
                      <h3 className="text-2xl font-bold text-foreground mb-3 leading-tight group-hover:text-primary transition-colors">
                        {catalog.title}
                      </h3>
                      <p className="text-muted-foreground text-sm flex-1 leading-relaxed line-clamp-3">
                        {catalog.description}
                      </p>
                      
                      <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
                        <a 
                          href={catalog.file_url} 
                          target="_blank" 
                          rel="noreferrer"
                          className="px-6 py-3 bg-primary text-primary-foreground font-bold text-xs uppercase tracking-widest rounded-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
                        >
                          <Download className="w-4 h-4" />
                          {t("catalogsPage.download")}
                        </a>
                        <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest bg-secondary px-3 py-1 rounded-full">
                          PDF Portfolio
                        </span>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Catalogs;
