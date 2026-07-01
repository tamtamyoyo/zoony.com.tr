import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Calendar, User, ArrowRight, BookOpen } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ScrollReveal from "@/components/ScrollReveal";
import { useLanguage } from "@/contexts/LanguageContext";
import { Helmet } from "react-helmet-async";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";

interface BlogPost {
  id: string;
  slug: string;
  title_en: string;
  title_ar: string;
  excerpt_en: string;
  excerpt_ar: string;
  cover_image: string | null;
  published_at: string;
  tags: string[];
}

const FALLBACK_BLOGS: BlogPost[] = [
  {
    id: "1",
    slug: "turkey-sourcing-guide",
    title_en: "The Ultimate Guide to Sourcing from Turkey in 2026",
    title_ar: "الدليل الشامل للاستيراد من تركيا في 2026",
    excerpt_en: "Discover why Turkey is becoming the global hub for textile and machinery manufacturing, and how to navigate supplier verifications.",
    excerpt_ar: "اكتشف لماذا أصبحت تركيا المركز العالمي لتصنيع المنسوجات والآلات وكيفية التحقق من الموردين.",
    cover_image: "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?w=800&q=80",
    published_at: new Date().toISOString(),
    tags: ["Sourcing", "Guides"]
  },
  {
    id: "2",
    slug: "shipping-rates-update",
    title_en: "Container Shipping Rates Update: Turkey to Middle East",
    title_ar: "تحديث أسعار شحن الحاويات: تركيا إلى الشرق الأوسط",
    excerpt_en: "An analysis of the current freight market, sea vs. land routes from Istanbul to Dubai and Riyadh.",
    excerpt_ar: "تحليل لسوق الشحن الحالي، الطرق البحرية مقابل البرية من اسطنبول إلى دبي والرياض.",
    cover_image: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1e0?w=800&q=80",
    published_at: new Date(Date.now() - 86400000).toISOString(),
    tags: ["Logistics", "Market Update"]
  }
];

const Blog = () => {
  const { isRTL, language } = useLanguage();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const { data, error } = await supabase
          .from('blog_posts')
          .select('id, slug, title_en, title_ar, excerpt_en, excerpt_ar, cover_image, published_at, tags')
          .eq('status', 'published')
          .order('published_at', { ascending: false });

        if (error) throw error;
        
        if (data && data.length > 0) {
          setPosts(data);
        } else {
          setPosts(FALLBACK_BLOGS);
        }
      } catch (err) {
        console.warn("Database error, using mock blog data", err);
        setPosts(FALLBACK_BLOGS);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  return (
    <div className="min-h-screen bg-background" dir={isRTL ? "rtl" : "ltr"}>
      <Helmet>
        <title>{t("blog.pageTitle")} | Zoony Group</title>
        <meta name="description" content={t("blog.heroSubtitle")} />
      </Helmet>
      
      <Header />
      <WhatsAppButton />

      <section className="pt-32 sm:pt-40 pb-16 relative overflow-hidden bg-gradient-to-b from-secondary to-background">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--primary)/0.15),transparent_60%)]" />
        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
          <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 backdrop-blur-md">
            {t("blog.badge")}
          </Badge>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-foreground mb-6 leading-tight">
            {t("blog.heroTitle")} <span className="text-primary">{t("blog.heroTitleHighlight")}</span>
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground">
            {t("blog.heroSubtitle")}
          </p>
        </div>
      </section>

      <section className="py-16 pb-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {loading ? (
              [1, 2, 3].map(n => (
                <div key={n} className="h-[450px] rounded-[2.5rem] bg-secondary animate-pulse border border-border" />
              ))
            ) : posts.length === 0 ? (
              <div className="col-span-full py-20 text-center text-muted-foreground">
                <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>{isRTL ? "لم يتم نشر أي مقالات بعد." : language === 'tr' ? "Henüz makale yayınlanmadı." : "No articles published yet."}</p>
              </div>
            ) : (
              posts.map((post, idx) => {
                const title = language === 'ar' ? post.title_ar || post.title_en : post.title_en;
                const excerpt = language === 'ar' ? post.excerpt_ar || post.excerpt_en : post.excerpt_en;
                
                return (
                  <ScrollReveal key={post.id} direction="up" delay={idx * 100}>
                    <div className="group bg-card/50 backdrop-blur-md border border-border rounded-[2.5rem] overflow-hidden hover:border-primary/50 transition-all hover:shadow-2xl hover:-translate-y-2 flex flex-col h-full">
                      <div className="relative aspect-video overflow-hidden bg-secondary">
                        {post.cover_image ? (
                          <img 
                            src={post.cover_image} 
                            alt={title} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                        ) : (
                          <div className="flex items-center justify-center w-full h-full opacity-20">
                            <BookOpen className="w-12 h-12" />
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute bottom-4 left-4 flex gap-2">
                          {(post.tags || []).slice(0, 2).map((tag, i) => (
                            <span key={i} className="px-2 py-1 bg-black/50 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div className="p-8 flex-1 flex flex-col">
                        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4 font-medium uppercase tracking-widest">
                          <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> {new Date(post.published_at).toLocaleDateString()}</span>
                          <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5" /> {t("blog.author")}</span>
                        </div>
                        
                        <h3 className="text-2xl font-bold text-foreground mb-3 leading-snug group-hover:text-primary transition-colors line-clamp-2">
                          {title}
                        </h3>
                        
                        <p className="text-muted-foreground text-sm flex-1 leading-relaxed line-clamp-3 mb-6">
                          {excerpt}
                        </p>
                        
                        <div className="pt-6 border-t border-white/5">
                          <Link 
                            to={`/blog/${post.slug}`} 
                            className="inline-flex items-center text-sm font-bold text-foreground hover:text-primary transition-colors uppercase tracking-widest"
                          >
                            {t("blog.readArticle")} <ArrowRight className={`w-4 h-4 ${isRTL ? 'mr-2 rotate-180' : 'ml-2'}`} />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;
