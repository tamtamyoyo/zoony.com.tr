import { useState } from "react";
import { Link } from "react-router-dom";
import { 
  ShirtIcon, 
  Building2, 
  Sofa, 
  Factory, 
  Apple, 
  Car,
  CheckCircle,
  Users,
  Globe,
  Award,
  Send,
  MapPin,
  Phone,
  Mail
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/contexts/LanguageContext";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Helmet } from "react-helmet-async";
import { supabase } from "@/lib/supabase";

const TurkeySourcing = () => {
  const { t, isRTL } = useLanguage();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    productCategory: "",
    quantity: "",
    message: "",
  });

  const categories = [
    { 
      icon: ShirtIcon, 
      key: "textiles", 
      color: "from-blue-500 to-cyan-500",
      products: t("expertise.categories.textiles.products") as unknown as string[]
    },
    { 
      icon: Building2, 
      key: "marble", 
      color: "from-amber-500 to-orange-500",
      products: t("expertise.categories.marble.products") as unknown as string[]
    },
    { 
      icon: Sofa, 
      key: "furniture", 
      color: "from-green-500 to-emerald-500",
      products: t("expertise.categories.furniture.products") as unknown as string[]
    },
    { 
      icon: Factory, 
      key: "machinery", 
      color: "from-purple-500 to-violet-500",
      products: t("expertise.categories.machinery.products") as unknown as string[]
    },
    { 
      icon: Apple, 
      key: "food", 
      color: "from-red-500 to-rose-500",
      products: t("expertise.categories.food.products") as unknown as string[]
    },
    { 
      icon: Car, 
      key: "automotive", 
      color: "from-gray-500 to-slate-500",
      products: t("expertise.categories.automotive.products") as unknown as string[]
    },
  ];

  const supplierStats = [
    { value: "500+", label: t("sourcing.stats.suppliers") },
    { value: "15+", label: t("sourcing.stats.cities") },
    { value: "50+", label: t("sourcing.stats.factories") },
    { value: "99%", label: t("sourcing.stats.satisfaction") },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await supabase.from("contact_messages").insert([
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          message: `[Sourcing Request] Category: ${formData.productCategory}, Quantity: ${formData.quantity}\n\n${formData.message}`,
        },
      ]);

      if (error) throw error;

      toast({
        title: t("sourcing.form.success"),
        description: t("sourcing.form.successDesc"),
      });
      setFormData({
        name: "",
        email: "",
        company: "",
        phone: "",
        productCategory: "",
        quantity: "",
        message: "",
      });
    } catch (error) {
      console.error("Submission error:", error);
      toast({
        title: isRTL ? "خطأ" : "Error",
        description: isRTL 
          ? "فشل إرسال طلبك. يرجى المحاولة مرة أخرى لاحقاً." 
          : "Failed to send your request. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen bg-background" dir={isRTL ? "rtl" : "ltr"}>
      <Helmet>
        <title>{t("turkeySourcing.heroTitle")} | Zoony Group</title>
        <meta name="description" content={t("turkeySourcing.heroSubtitle")} />
      </Helmet>
      <Header />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background" />
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23E31837' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6 animate-fade-in">
              {t("sourcing.hero.badge")}
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              {t("sourcing.hero.title")}{" "}
              <span className="text-primary">{t("sourcing.hero.titleHighlight")}</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              {t("sourcing.hero.subtitle")}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 glow">
                <a href="#quote-form">{t("sourcing.hero.requestQuote")}</a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#categories">{t("sourcing.hero.browseCategories")}</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Supplier Network Stats */}
      <section className="py-16 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {supplierStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section id="categories" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-primary text-sm font-medium uppercase tracking-wider">
              {t("sourcing.categories.label")}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
              {t("sourcing.categories.title")}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t("sourcing.categories.subtitle")}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <div 
                key={category.key}
                className="group relative bg-card border border-border rounded-2xl p-6 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <category.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {t(`expertise.categories.${category.key}.title`)}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {t(`expertise.categories.${category.key}.desc`)}
                </p>
                <ul className="space-y-2">
                  {category.products.map((product, idx) => (
                    <li key={idx} className={`flex items-center gap-2 text-sm text-muted-foreground ${isRTL ? "flex-row-reverse" : ""}`}>
                      <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                      {product}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supplier Network */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-primary text-sm font-medium uppercase tracking-wider">
                {t("sourcing.network.label")}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
                {t("sourcing.network.title")}
              </h2>
              <p className="text-muted-foreground mb-8">
                {t("sourcing.network.description")}
              </p>
              
              <div className="space-y-6">
                {[
                  { icon: Users, title: t("sourcing.network.feature1.title"), desc: t("sourcing.network.feature1.desc") },
                  { icon: Globe, title: t("sourcing.network.feature2.title"), desc: t("sourcing.network.feature2.desc") },
                  { icon: Award, title: t("sourcing.network.feature3.title"), desc: t("sourcing.network.feature3.desc") },
                ].map((feature, index) => (
                  <div key={index} className={`flex gap-4 ${isRTL ? "flex-row-reverse text-right" : ""}`}>
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">{feature.title}</h4>
                      <p className="text-sm text-muted-foreground">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map/Visual */}
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-primary/20 to-primary/5 rounded-3xl flex items-center justify-center overflow-hidden">
                <svg viewBox="0 0 400 400" className="w-full h-full p-8">
                  {/* Turkey outline simplified */}
                  <path
                    d="M80,180 Q120,160 180,170 Q240,175 300,160 Q340,155 360,180 Q365,200 350,220 Q320,250 280,260 Q240,265 200,250 Q160,240 120,250 Q90,255 70,240 Q55,220 60,200 Q65,185 80,180 Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-primary"
                  />
                  {/* City dots */}
                  {[
                    { x: 280, y: 190, name: "Istanbul" },
                    { x: 120, y: 220, name: "Izmir" },
                    { x: 240, y: 200, name: "Bursa" },
                    { x: 200, y: 250, name: "Mersin" },
                    { x: 320, y: 220, name: "Gaziantep" },
                  ].map((city, i) => (
                    <g key={i}>
                      <circle cx={city.x} cy={city.y} r="8" className="fill-primary animate-pulse" />
                      <circle cx={city.x} cy={city.y} r="12" className="fill-primary/30" />
                      <text x={city.x} y={city.y - 15} textAnchor="middle" className="fill-foreground text-xs font-medium">
                        {city.name}
                      </text>
                    </g>
                  ))}
                  {/* Connection lines */}
                  <path
                    d="M280,190 L240,200 L200,250 M280,190 L320,220"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeDasharray="4,4"
                    className="text-primary/50"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Request Form */}
      <section id="quote-form" className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-primary text-sm font-medium uppercase tracking-wider">
                {t("sourcing.form.label")}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
                {t("sourcing.form.title")}
              </h2>
              <p className="text-muted-foreground">
                {t("sourcing.form.subtitle")}
              </p>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8 md:p-12">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      {t("sourcing.form.name")} *
                    </label>
                    <Input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="bg-secondary border-border"
                      dir={isRTL ? "rtl" : "ltr"}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      {t("sourcing.form.email")} *
                    </label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="bg-secondary border-border"
                      dir="ltr"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      {t("sourcing.form.company")}
                    </label>
                    <Input
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="bg-secondary border-border"
                      dir={isRTL ? "rtl" : "ltr"}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      {t("sourcing.form.phone")}
                    </label>
                    <Input
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="bg-secondary border-border"
                      dir="ltr"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      {t("sourcing.form.category")} *
                    </label>
                    <select
                      name="productCategory"
                      value={formData.productCategory}
                      onChange={handleChange}
                      required
                      className="w-full h-10 px-3 rounded-md bg-secondary border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      dir={isRTL ? "rtl" : "ltr"}
                    >
                      <option value="">{t("sourcing.form.selectCategory")}</option>
                      {categories.map(cat => (
                        <option key={cat.key} value={cat.key}>
                          {t(`expertise.categories.${cat.key}.title`)}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      {t("sourcing.form.quantity")}
                    </label>
                    <Input
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleChange}
                      placeholder={t("sourcing.form.quantityPlaceholder")}
                      className="bg-secondary border-border"
                      dir={isRTL ? "rtl" : "ltr"}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    {t("sourcing.form.message")} *
                  </label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder={t("sourcing.form.messagePlaceholder")}
                    className="bg-secondary border-border resize-none"
                    dir={isRTL ? "rtl" : "ltr"}
                  />
                </div>
                <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 glow">
                  <Send className={`w-5 h-5 ${isRTL ? "ml-2" : "mr-2"}`} />
                  {t("sourcing.form.submit")}
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              {[
                { icon: MapPin, title: t("sourcing.contact.location"), value: "Istanbul, Turkey" },
                { icon: Phone, title: t("sourcing.contact.phone"), value: "+90 212 555 1234" },
                { icon: Mail, title: t("sourcing.contact.email"), value: "sourcing@zoony.com.tr" },
              ].map((item, index) => (
                <div 
                  key={index}
                  className={`flex items-center gap-4 p-4 bg-card border border-border rounded-xl ${isRTL ? "flex-row-reverse text-right" : ""}`}
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{item.title}</p>
                    <p className="font-medium text-foreground">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TurkeySourcing;
