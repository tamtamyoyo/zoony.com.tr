import { useState } from "react";
import { Link } from "react-router-dom";
import { Calendar, Clock, ArrowRight, Search, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useLanguage } from "@/contexts/LanguageContext";

interface BlogPost {
  id: string;
  title: string;
  titleAr: string;
  excerpt: string;
  excerptAr: string;
  category: string;
  categoryAr: string;
  image: string;
  date: string;
  readTime: string;
  author: string;
}

const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "Top 10 Turkish Products in High Demand Globally",
    titleAr: "أفضل 10 منتجات تركية مطلوبة عالمياً",
    excerpt: "Discover the most sought-after Turkish products in international markets, from premium textiles to world-renowned marble and beyond.",
    excerptAr: "اكتشف أكثر المنتجات التركية طلباً في الأسواق الدولية، من المنسوجات الفاخرة إلى الرخام العالمي وأكثر.",
    category: "Turkish Trade",
    categoryAr: "التجارة التركية",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800",
    date: "2024-01-15",
    readTime: "5 min",
    author: "Ahmed Hassan"
  },
  {
    id: "2",
    title: "How to Verify Turkish Suppliers: A Complete Guide",
    titleAr: "كيفية التحقق من الموردين الأتراك: دليل شامل",
    excerpt: "Learn the essential steps to verify and evaluate Turkish suppliers before placing your first order. Avoid scams and find reliable partners.",
    excerptAr: "تعلم الخطوات الأساسية للتحقق وتقييم الموردين الأتراك قبل إجراء طلبك الأول. تجنب الاحتيال واعثر على شركاء موثوقين.",
    category: "Sourcing Tips",
    categoryAr: "نصائح التوريد",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800",
    date: "2024-01-10",
    readTime: "8 min",
    author: "Sarah Ahmed"
  },
  {
    id: "3",
    title: "Understanding Incoterms: FOB vs CIF Explained",
    titleAr: "فهم شروط التجارة الدولية: شرح FOB مقابل CIF",
    excerpt: "A comprehensive breakdown of international shipping terms and how they affect your bottom line when importing from Turkey.",
    excerptAr: "تحليل شامل لمصطلحات الشحن الدولي وكيف تؤثر على أرباحك عند الاستيراد من تركيا.",
    category: "Logistics",
    categoryAr: "الخدمات اللوجستية",
    image: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=800",
    date: "2024-01-05",
    readTime: "6 min",
    author: "Omar Khalil"
  },
  {
    id: "4",
    title: "Turkish Textile Industry: 2024 Market Overview",
    titleAr: "صناعة المنسوجات التركية: نظرة عامة على سوق 2024",
    excerpt: "Explore the current state of Turkey's textile industry, emerging trends, and opportunities for international buyers.",
    excerptAr: "استكشف الوضع الحالي لصناعة المنسوجات في تركيا والاتجاهات الناشئة والفرص للمشترين الدوليين.",
    category: "Turkish Trade",
    categoryAr: "التجارة التركية",
    image: "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=800",
    date: "2023-12-28",
    readTime: "7 min",
    author: "Fatima Ali"
  },
  {
    id: "5",
    title: "Customs Documentation: Essential Papers for Turkish Imports",
    titleAr: "وثائق الجمارك: الأوراق الأساسية للاستيراد من تركيا",
    excerpt: "Complete checklist of required documentation for smooth customs clearance when importing goods from Turkey.",
    excerptAr: "قائمة كاملة بالوثائق المطلوبة للتخليص الجمركي السلس عند استيراد البضائع من تركيا.",
    category: "Logistics",
    categoryAr: "الخدمات اللوجستية",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800",
    date: "2023-12-20",
    readTime: "5 min",
    author: "Hassan Mahmoud"
  },
  {
    id: "6",
    title: "Negotiating with Turkish Manufacturers: Cultural Tips",
    titleAr: "التفاوض مع المصنعين الأتراك: نصائح ثقافية",
    excerpt: "Master the art of negotiation with Turkish business partners by understanding cultural nuances and best practices.",
    excerptAr: "أتقن فن التفاوض مع الشركاء التجاريين الأتراك من خلال فهم الفروق الثقافية وأفضل الممارسات.",
    category: "Sourcing Tips",
    categoryAr: "نصائح التوريد",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800",
    date: "2023-12-15",
    readTime: "6 min",
    author: "Layla Ibrahim"
  }
];

const categories = [
  { en: "All", ar: "الكل" },
  { en: "Turkish Trade", ar: "التجارة التركية" },
  { en: "Sourcing Tips", ar: "نصائح التوريد" },
  { en: "Logistics", ar: "الخدمات اللوجستية" }
];

const Blog = () => {
  const { t, isRTL, language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPosts = blogPosts.filter(post => {
    const title = language === "ar" ? post.titleAr : post.title;
    const category = language === "ar" ? post.categoryAr : post.category;
    const matchesSearch = title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || 
      (language === "ar" ? post.categoryAr === selectedCategory : post.category === selectedCategory);
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-background" dir={isRTL ? "rtl" : "ltr"}>
      <Header />

      {/* Hero Section */}
      <section className="pt-24 sm:pt-32 pb-12 sm:pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--primary)/0.15),transparent_50%)]" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <Badge className="mb-4 sm:mb-6 bg-primary/10 text-primary border-primary/20">
              {t("blog.badge")}
            </Badge>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 sm:mb-6">
              {t("blog.title")}
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8 px-4">
              {t("blog.subtitle")}
            </p>

            {/* Search */}
            <div className="max-w-md mx-auto relative px-4 sm:px-0">
              <Search className={`absolute ${isRTL ? "right-7 sm:right-3" : "left-7 sm:left-3"} top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground`} />
              <Input
                type="text"
                placeholder={t("blog.searchPlaceholder")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`${isRTL ? "pr-10" : "pl-10"} bg-secondary border-border`}
                dir={isRTL ? "rtl" : "ltr"}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-6 sm:py-8 border-y border-border bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className={`flex flex-wrap justify-center gap-2 sm:gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
            {categories.map((cat) => (
              <Button
                key={cat.en}
                variant={selectedCategory === (language === "ar" ? cat.ar : cat.en) ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(language === "ar" ? cat.ar : cat.en)}
                className={`text-xs sm:text-sm ${selectedCategory === (language === "ar" ? cat.ar : cat.en) 
                  ? "bg-primary text-primary-foreground" 
                  : "border-border text-muted-foreground hover:text-foreground"}`}
              >
                <Tag className={`w-3 h-3 sm:w-4 sm:h-4 ${isRTL ? "ml-1 sm:ml-2" : "mr-1 sm:mr-2"}`} />
                {language === "ar" ? cat.ar : cat.en}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="group bg-card border border-border rounded-xl overflow-hidden hover-lift"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={post.image}
                    alt={language === "ar" ? post.titleAr : post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 sm:p-6">
                  <Badge variant="secondary" className="mb-2 sm:mb-3 text-xs">
                    {language === "ar" ? post.categoryAr : post.category}
                  </Badge>
                  <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-2 sm:mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                    {language === "ar" ? post.titleAr : post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-3 sm:mb-4 line-clamp-2 sm:line-clamp-3">
                    {language === "ar" ? post.excerptAr : post.excerpt}
                  </p>
                  <div className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4 text-sm text-muted-foreground ${isRTL ? "sm:flex-row-reverse" : ""}`}>
                    <div className={`flex items-center gap-3 sm:gap-4 text-xs sm:text-sm ${isRTL ? "flex-row-reverse" : ""}`}>
                      <span className={`flex items-center gap-1 ${isRTL ? "flex-row-reverse" : ""}`}>
                        <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                        {new Date(post.date).toLocaleDateString(language === "ar" ? "ar-SA" : "en-US", { 
                          year: 'numeric', 
                          month: 'short', 
                          day: 'numeric' 
                        })}
                      </span>
                      <span className={`flex items-center gap-1 ${isRTL ? "flex-row-reverse" : ""}`}>
                        <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                        {post.readTime}
                      </span>
                    </div>
                    <Link to={`/blog/${post.id}`}>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="text-primary hover:text-primary/80 p-0 text-sm"
                      >
                        {t("blog.readMore")}
                        <ArrowRight className={`w-4 h-4 ${isRTL ? "mr-1 rotate-180" : "ml-1"}`} />
                      </Button>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg">{t("blog.noResults")}</p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              {t("blog.newsletter.title")}
            </h2>
            <p className="text-muted-foreground mb-8">
              {t("blog.newsletter.subtitle")}
            </p>
            <div className={`flex gap-3 max-w-md mx-auto ${isRTL ? "flex-row-reverse" : ""}`}>
              <Input
                type="email"
                placeholder={t("blog.newsletter.placeholder")}
                className="bg-background border-border"
                dir={isRTL ? "rtl" : "ltr"}
              />
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground shrink-0">
                {t("blog.newsletter.button")}
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Blog;
