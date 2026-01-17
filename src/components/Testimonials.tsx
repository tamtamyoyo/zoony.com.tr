import { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { t, isRTL } = useLanguage();

  const testimonials = [
    {
      name: "Ahmed Al-Rashid",
      company: "Al-Rashid Trading Co.",
      location: "Dubai, UAE",
      rating: 5,
      text: {
        en: "Zoony Group has been instrumental in connecting us with premium Turkish manufacturers. Their attention to quality and timely delivery is unmatched.",
        ar: "كانت زووني جروب عاملاً أساسياً في ربطنا بأفضل المصنعين الأتراك. اهتمامهم بالجودة والتوصيل في الوقت المحدد لا مثيل له.",
      },
    },
    {
      name: "Sarah Chen",
      company: "Global Imports Ltd.",
      location: "Singapore",
      rating: 5,
      text: {
        en: "The best logistics partner we've worked with. Their Turkish sourcing expertise saved us 30% on procurement costs while improving product quality.",
        ar: "أفضل شريك لوجستي عملنا معه. خبرتهم في التوريد التركي وفرت لنا 30% من تكاليف المشتريات مع تحسين جودة المنتجات.",
      },
    },
    {
      name: "Michael Thompson",
      company: "EuroStyle Furniture",
      location: "London, UK",
      rating: 5,
      text: {
        en: "From marble to furniture, Zoony Group handles everything professionally. Their quality inspection services give us complete peace of mind.",
        ar: "من الرخام إلى الأثاث، تتعامل زووني جروب مع كل شيء باحترافية. خدمات فحص الجودة لديهم تمنحنا راحة البال الكاملة.",
      },
    },
    {
      name: "Fatima Hassan",
      company: "Mena Textiles",
      location: "Cairo, Egypt",
      rating: 5,
      text: {
        en: "The Arabic support and understanding of Middle Eastern markets makes Zoony Group our go-to partner for Turkish textile imports.",
        ar: "الدعم العربي وفهم أسواق الشرق الأوسط يجعل زووني جروب شريكنا المفضل لاستيراد المنسوجات التركية.",
      },
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <section className="py-24 bg-secondary relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            {t("testimonials.sectionLabel")}
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mt-4 mb-6">
            {t("testimonials.sectionTitle")}
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-2xl p-8 md:p-12 border border-border relative card-glow">
            {/* Quote icon */}
            <Quote className="w-12 h-12 text-primary/20 absolute top-6 right-6" />
            
            {/* Rating */}
            <div className="flex gap-1 mb-6">
              {Array.from({ length: current.rating }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-zoony-gold text-zoony-gold" />
              ))}
            </div>

            {/* Testimonial text */}
            <p className="text-xl md:text-2xl text-foreground leading-relaxed mb-8 font-light">
              "{isRTL ? current.text.ar : current.text.en}"
            </p>

            {/* Author */}
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-lg font-semibold text-foreground">{current.name}</h4>
                <p className="text-muted-foreground">{current.company}</p>
                <p className="text-sm text-primary">{current.location}</p>
              </div>

              {/* Navigation */}
              <div className="flex gap-2">
                <button
                  onClick={prevTestimonial}
                  className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all"
                >
                  {isRTL ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
                </button>
                <button
                  onClick={nextTestimonial}
                  className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all"
                >
                  {isRTL ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex ? "bg-primary w-8" : "bg-muted hover:bg-muted-foreground/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
