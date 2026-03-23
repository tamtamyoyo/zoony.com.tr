import { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import Card3D from "./Card3D";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  features?: string[];
  link?: string;
  delay?: number;
}

const ServiceCard = ({
  icon: Icon,
  title,
  description,
  features = [],
  link = "/services",
  delay = 0,
}: ServiceCardProps) => {
  const { t, isRTL } = useLanguage();

  return (
    <Card3D intensity={12}>
      <div
        className={`group relative bg-card rounded-xl p-8 border border-border hover:border-primary/50 transition-all duration-500 h-full flex flex-col`}
        style={{ animationDelay: `${delay}ms` }}
      >
        {/* Animated gradient border on hover */}
        <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/0 via-primary/5 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Glow effect on hover */}
        <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl bg-primary/10 -z-10" />
        
        <div className={`relative z-10 flex flex-col h-full ${isRTL ? "items-end text-right" : "items-center sm:items-start text-center sm:text-left"}`}>
          {/* Icon with animation */}
          <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
            <Icon className="w-7 h-7 text-primary transition-transform duration-300 group-hover:rotate-12" />
          </div>

          {/* Content */}
          <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">{title}</h3>
          <p className="text-muted-foreground text-sm leading-relaxed mb-4">
            {description}
          </p>

          {/* Features with staggered animation */}
          {features.length > 0 && (
            <ul className="space-y-2 mb-6 w-full">
              {features.map((feature, index) => (
                <li
                  key={index}
                  className={`flex items-center gap-2 text-sm text-muted-foreground group-hover:text-foreground/80 transition-colors ${isRTL ? "flex-row-reverse" : "justify-center sm:justify-start"}`}
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary group-hover:scale-125 transition-transform shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          )}

          {/* Link with animated arrow */}
          <Link
            to={link}
            className={`inline-flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all duration-300 link-underline mt-auto ${isRTL ? "flex-row-reverse" : ""}`}
          >
            {t("services.learnMore")}
            <span className={`transform group-hover:translate-x-1 transition-transform ${isRTL ? "rotate-180 group-hover:-translate-x-1" : ""}`}>→</span>
          </Link>
        </div>
      </div>
    </Card3D>
  );
};

export default ServiceCard;
