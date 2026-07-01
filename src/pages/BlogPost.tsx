import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Calendar, User, ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useLanguage } from "@/contexts/LanguageContext";
import { Helmet } from "react-helmet-async";
import { supabase } from "@/lib/supabase";

interface BlogPostData {
  id: string;
  slug: string;
  title_en: string;
  title_ar: string;
  content_en: string;
  content_ar: string;
  cover_image: string | null;
  published_at: string;
  tags: string[];
}

const BlogPost = () => {
  const { id } = useParams<{ id: string }>(); // 'id' acts as 'slug' here because Route is /blog/:id
  const { t, isRTL, language } = useLanguage();
  const [post, setPost] = useState<BlogPostData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        if (!id) return;
        const { data, error } = await supabase
          .from('blog_posts')
          .select('*')
          .eq('slug', id)
          .single();

        if (error) throw error;
        setPost(data);
      } catch (err) {
        console.error("Error fetching post, possibly DB not connected", err);
        // We could fallback to mock data, but we'll just leave it null to show 404
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex flex-col pt-32 items-center">
        <Header />
        <div className="w-full max-w-4xl px-4 animate-pulse">
          <div className="h-10 bg-secondary rounded w-3/4 mb-6"></div>
          <div className="h-64 bg-secondary rounded w-full mb-10"></div>
          <div className="space-y-4">
            <div className="h-4 bg-secondary rounded w-full"></div>
            <div className="h-4 bg-secondary rounded w-full"></div>
            <div className="h-4 bg-secondary rounded w-5/6"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center">
        <Header />
        <h1 className="text-4xl font-bold">{t("nav.postNotFound")}</h1>
        <p className="mt-4 text-muted-foreground">{t("nav.postNotFoundDesc")}</p>
        <Link to="/blog" className="mt-8 text-primary hover:underline">
          {t("nav.returnToBlog")}
        </Link>
        <Footer />
      </div>
    );
  }

  const title = language === 'ar' ? post.title_ar || post.title_en : post.title_en;
  const content = language === 'ar' ? post.content_ar || post.content_en : post.content_en;

  return (
    <div className="min-h-screen bg-background" dir={isRTL ? "rtl" : "ltr"}>
      <Helmet>
        <title>{title} | Zoony Group Blog</title>
        <meta name="description" content={title} />
      </Helmet>
      
      <Header />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="pt-32 sm:pt-40 pb-16 relative overflow-hidden bg-gradient-to-b from-secondary to-background">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--primary)/0.15),transparent_60%)]" />
        <div className="container mx-auto px-4 relative z-10 max-w-4xl">
          <Link to="/blog" className="inline-flex items-center text-sm font-bold text-muted-foreground hover:text-foreground mb-8 uppercase tracking-widest transition-colors">
            <ArrowLeft className={`w-4 h-4 ${isRTL ? 'ml-2 rotate-180' : 'mr-2'}`} />
            {t("nav.backToArticles")}
          </Link>
          
          <div className="flex flex-wrap gap-2 mb-6">
            {(post.tags || []).map((tag, i) => (
              <span key={i} className="px-3 py-1 bg-primary/10 text-primary border border-primary/20 text-xs font-bold uppercase tracking-widest rounded-full">
                {tag}
              </span>
            ))}
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-foreground mb-8 leading-tight">
            {title}
          </h1>

          <div className="flex items-center gap-6 text-sm text-muted-foreground font-medium uppercase tracking-widest border-t border-border pt-6">
            <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {new Date(post.published_at).toLocaleDateString()}</span>
            <span className="flex items-center gap-1.5"><User className="w-4 h-4" /> {t("blog.author")}</span>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="pb-24">
        <div className="container mx-auto px-4 max-w-4xl">
          {post.cover_image && (
            <div className="aspect-video w-full rounded-[2.5rem] overflow-hidden mb-16 shadow-2xl">
              <img src={post.cover_image} alt={title} className="w-full h-full object-cover" />
            </div>
          )}

          <div 
            className="prose prose-invert prose-lg max-w-none 
              prose-headings:font-black prose-headings:text-foreground
              prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6
              prose-p:text-muted-foreground prose-p:leading-relaxed prose-p:mb-6
              prose-a:text-primary prose-a:no-underline hover:prose-a:underline
              prose-strong:text-foreground prose-strong:font-bold
              prose-ul:list-disc prose-ul:text-muted-foreground prose-li:mb-2
              prose-ol:list-decimal
              prose-blockquote:border-primary prose-blockquote:bg-primary/5 prose-blockquote:p-6 prose-blockquote:rounded-r-2xl prose-blockquote:text-foreground prose-blockquote:not-italic"
            dangerouslySetInnerHTML={{ __html: content }} 
          />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BlogPost;
