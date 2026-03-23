import { Shirt, Mountain, Sofa, Settings, Apple, Car } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const TurkeyExpertise = () => {
  const { t, isRTL } = useLanguage();

  const categories = [
    { icon: Shirt, key: "textiles", color: "from-rose-500/20 to-rose-500/5" },
    { icon: Mountain, key: "marble", color: "from-amber-500/20 to-amber-500/5" },
    { icon: Sofa, key: "furniture", color: "from-emerald-500/20 to-emerald-500/5" },
    { icon: Settings, key: "machinery", color: "from-blue-500/20 to-blue-500/5" },
    { icon: Apple, key: "food", color: "from-green-500/20 to-green-500/5" },
    { icon: Car, key: "automotive", color: "from-purple-500/20 to-purple-500/5" },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-hero-pattern opacity-50" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            {t("expertise.sectionTitle")}
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mt-4 mb-6">
            {t("expertise.sectionSubtitle")}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className="group relative bg-card rounded-2xl p-8 border border-border hover:border-primary/50 transition-all duration-500 overflow-hidden"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Gradient background on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />
                
                <div className="relative z-10 flex flex-col items-center sm:items-start text-center sm:text-left">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-foreground mb-3">
                    {t(`expertise.categories.${category.key}.title`)}
                  </h3>
                  
                  <p className="text-muted-foreground">
                    {t(`expertise.categories.${category.key}.desc`)}
                  </p>
                </div>

                {/* Decorative corner */}
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/5 rounded-full group-hover:scale-150 transition-transform duration-500" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TurkeyExpertise;
