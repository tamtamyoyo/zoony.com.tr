import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

const NotFound = () => {
  const location = useLocation();
  const { t, isRTL } = useLanguage();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4" dir={isRTL ? "rtl" : "ltr"}>
      <div className="text-center max-w-md mx-auto">
        {/* 404 Number */}
        <div className="relative mb-6 sm:mb-8">
          <span className="text-[120px] sm:text-[180px] md:text-[200px] font-bold text-primary/10 leading-none select-none">
            404
          </span>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-5xl sm:text-6xl md:text-7xl font-bold text-primary">404</span>
          </div>
        </div>
        
        {/* Message */}
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-3 sm:mb-4">
          {t("notFound.title") || "Page Not Found"}
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground mb-6 sm:mb-8 px-4">
          {t("notFound.description") || "The page you're looking for doesn't exist or has been moved."}
        </p>
        
        {/* Actions */}
        <div className={`flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 ${isRTL ? "sm:flex-row-reverse" : ""}`}>
          <Button asChild size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90">
            <Link to="/" className={`flex items-center gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
              <Home className="w-4 h-4" />
              {t("notFound.backHome") || "Back to Home"}
            </Link>
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            onClick={() => window.history.back()}
            className="w-full sm:w-auto border-border"
          >
            <ArrowLeft className={`w-4 h-4 ${isRTL ? "ml-2 rotate-180" : "mr-2"}`} />
            {t("notFound.goBack") || "Go Back"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;