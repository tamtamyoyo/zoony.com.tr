import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Package, Search, ChevronDown, Ship, Plane, Truck, FileCheck, Warehouse, ClipboardCheck, Presentation, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import LanguageToggle from "@/components/LanguageToggle";
import { useLanguage } from "@/contexts/LanguageContext";
import zoonyLogo from "@/assets/zoony-logo.png";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [trackingId, setTrackingId] = useState("");
  const location = useLocation();
  const { t, isRTL, language } = useLanguage();

  const mainNavLinks = [
    { name: t("nav.home"), path: "/" },
    { name: t("nav.turkeySourcing"), path: "/turkey-sourcing" },
    { name: t("nav.about"), path: "/about" },
    { name: t("nav.contact"), path: "/contact" },
  ];

  const serviceLinks = [
    { name: t("servicesPage.productSourcing.title"), path: "/services/sourcing", icon: Package, desc: "Access premium Turkish manufacturers" },
    { name: t("servicesPage.inspection.title"), path: "/services/inspection", icon: ClipboardCheck, desc: "Quality control & factory audits" },
    { name: t("servicesPage.seaFreight.title"), path: "/services/shipping", icon: Ship, desc: "Sea, air & land freight solutions" },
    { name: t("servicesPage.customs.title"), path: "/services/customs", icon: FileCheck, desc: "Documentation & compliance" },
    { name: t("servicePages.consulting.badge"), path: "/services/consulting", icon: Presentation, desc: "Strategic Turkish market entry" },
    { name: t("servicePages.qualityControl.badge"), path: "/services/quality-control", icon: ShieldCheck, desc: "International quality standards" },
  ];

  const moreLinks = [
    { name: t("nav.blog"), path: "/blog" },
    { name: t("nav.news") || "News", path: "/news" },
    { name: t("nav.catalogs") || "Catalogs", path: "/catalogs" },
    { name: t("nav.certifications"), path: "/certifications" },
    { name: t("nav.portal"), path: "/portal" },
    { name: language === 'ar' ? "الأدوات" : language === 'tr' ? "Araçlar" : "Tools", path: "/tools" },
    { name: language === 'ar' ? "الأسئلة الشائعة" : language === 'tr' ? "SSS" : "FAQ", path: "/faq" },
    { name: language === 'ar' ? "فريقنا" : language === 'tr' ? "Ekibimiz" : "Team", path: "/team" },
    { name: language === 'ar' ? "التسعير" : language === 'tr' ? "Fiyatlandırma" : "Pricing", path: "/pricing" },
    { name: language === 'ar' ? "طلب عرض سعر" : language === 'tr' ? "Teklif Al" : "Get a Quote", path: "/quote-request" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const handleTrackOrder = () => {
    if (trackingId.trim()) {
      alert(`Tracking order: ${trackingId}`);
    }
  };

  const isServiceActive = location.pathname.startsWith("/services");

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-xl border-b border-border/50 shadow-lg"
          : "bg-background/80 backdrop-blur-md"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className={`flex items-center justify-between h-16 ${isRTL ? "flex-row-reverse" : ""}`}>
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group relative shrink-0">
            <div className="absolute -inset-2 bg-primary/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <img 
              src={zoonyLogo} 
              alt="Zoony Group" 
              className="h-10 w-auto group-hover:scale-105 transition-transform duration-300 relative z-10"
            />
          </Link>

          {/* Desktop Navigation */}
          <NavigationMenu className={`hidden lg:flex ${isRTL ? "flex-row-reverse" : ""}`}>
            <NavigationMenuList className={`gap-1 ${isRTL ? "flex-row-reverse" : ""}`}>
              {/* Main links */}
              {mainNavLinks.slice(0, 2).map((link) => (
                <NavigationMenuItem key={link.path}>
                  <Link
                    to={link.path}
                    className={`px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 hover:bg-primary/10 hover:text-primary ${
                      location.pathname === link.path ? "text-primary bg-primary/5" : "text-muted-foreground"
                    }`}
                  >
                    {link.name}
                  </Link>
                </NavigationMenuItem>
              ))}

              {/* Services Mega Menu */}
              <NavigationMenuItem>
                <NavigationMenuTrigger 
                  className={`px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 hover:bg-primary/10 bg-transparent data-[state=open]:bg-primary/10 ${
                    isServiceActive ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {t("nav.services")}
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="w-[500px] p-4 bg-card border border-border rounded-xl shadow-2xl">
                    <div className="grid grid-cols-2 gap-2">
                      {serviceLinks.map((service) => {
                        const Icon = service.icon;
                        return (
                          <Link
                            key={service.path}
                            to={service.path}
                            className="group flex items-start gap-3 p-3 rounded-lg hover:bg-primary/10 transition-all duration-200"
                          >
                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 group-hover:scale-110 transition-all">
                              <Icon className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                              <p className="font-medium text-foreground group-hover:text-primary transition-colors text-sm">
                                {service.name}
                              </p>
                              <p className="text-xs text-muted-foreground mt-0.5">
                                {service.desc}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                    <div className="mt-3 pt-3 border-t border-border">
                      <Link
                        to="/services"
                        className="flex items-center justify-center gap-2 py-2 text-sm font-medium text-primary hover:underline"
                      >
                        {t("nav.viewAllServices")}
                        <ChevronDown className="w-4 h-4 rotate-[-90deg]" />
                      </Link>
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* Remaining main links */}
              {mainNavLinks.slice(2).map((link) => (
                <NavigationMenuItem key={link.path}>
                  <Link
                    to={link.path}
                    className={`px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 hover:bg-primary/10 hover:text-primary ${
                      location.pathname === link.path ? "text-primary bg-primary/5" : "text-muted-foreground"
                    }`}
                  >
                    {link.name}
                  </Link>
                </NavigationMenuItem>
              ))}

              {/* More dropdown */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className="px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 hover:bg-primary/10 bg-transparent text-muted-foreground data-[state=open]:bg-primary/10">
                  More
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="w-48 p-2 bg-card border border-border rounded-xl shadow-2xl">
                    {moreLinks.map((link) => (
                      <Link
                        key={link.path}
                        to={link.path}
                        className={`block px-3 py-2 text-sm rounded-lg transition-all duration-200 hover:bg-primary/10 ${
                          location.pathname === link.path ? "text-primary bg-primary/5" : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {link.name}
                      </Link>
                    ))}
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          {/* Actions */}
          <div className={`hidden lg:flex items-center gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
            <LanguageToggle />

            <Dialog>
              <DialogTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="gap-2 text-muted-foreground hover:text-foreground hover:bg-primary/10"
                >
                  <Package className="w-4 h-4" />
                  <span className="hidden xl:inline">{t("nav.trackOrder")}</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-card border-border">
                <DialogHeader>
                  <DialogTitle className="text-foreground">{t("tracking.title")}</DialogTitle>
                </DialogHeader>
                <div className={`flex gap-2 mt-4 ${isRTL ? "flex-row-reverse" : ""}`}>
                  <Input
                    placeholder={t("tracking.placeholder")}
                    value={trackingId}
                    onChange={(e) => setTrackingId(e.target.value)}
                    className="bg-secondary border-border focus:border-primary"
                    dir={isRTL ? "rtl" : "ltr"}
                  />
                  <Button onClick={handleTrackOrder} className="bg-primary hover:bg-primary/90">
                    <Search className="w-4 h-4" />
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

            <Button asChild size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link to="/quote-request">{t("nav.getQuote")}</Link>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden text-foreground p-2 hover:bg-primary/10 rounded-lg transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <div className="relative w-6 h-6">
              <Menu className={`w-6 h-6 absolute inset-0 transition-all duration-300 ${isMobileMenuOpen ? "opacity-0 rotate-90" : "opacity-100 rotate-0"}`} />
              <X className={`w-6 h-6 absolute inset-0 transition-all duration-300 ${isMobileMenuOpen ? "opacity-100 rotate-0" : "opacity-0 -rotate-90"}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`lg:hidden bg-background/98 backdrop-blur-xl border-t border-border transition-all duration-500 overflow-hidden ${
          isMobileMenuOpen ? "max-h-[85vh] opacity-100" : "max-h-0 opacity-0"
        }`}
        dir={isRTL ? "rtl" : "ltr"}
      >
        <nav className="container mx-auto px-4 py-4 flex flex-col gap-1 max-h-[70vh] overflow-y-auto">
          {mainNavLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`text-base font-medium py-3 px-4 rounded-lg transition-all duration-200 ${isRTL ? "text-right" : "text-left"} ${
                location.pathname === link.path
                  ? "text-primary bg-primary/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              {link.name}
            </Link>
          ))}
          
          {/* Services section */}
          <div className="py-2">
            <p className={`px-4 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider ${isRTL ? "text-right" : "text-left"}`}>
              {t("nav.services")}
            </p>
            {serviceLinks.map((service) => {
              const Icon = service.icon;
              return (
                <Link
                  key={service.path}
                  to={service.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-3 py-3 px-4 rounded-lg transition-all duration-200 ${isRTL ? "flex-row-reverse text-right" : ""} ${
                    location.pathname === service.path
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {service.name}
                </Link>
              );
            })}
            <Link
              to="/services"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`text-sm text-primary py-2 px-4 hover:underline block ${isRTL ? "text-right" : "text-left"}`}
            >
              {isRTL ? "← " + t("nav.viewAllServices") : t("nav.viewAllServices") + " →"}
            </Link>
          </div>

          {/* More links */}
          <div className="py-2 border-t border-border">
            {moreLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-base font-medium py-3 px-4 rounded-lg transition-all duration-200 block ${isRTL ? "text-right" : "text-left"} ${
                  location.pathname === link.path
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className={`pt-3 mt-2 border-t border-border flex flex-col gap-2 ${isRTL ? "items-stretch" : ""}`}>
            <LanguageToggle />
            <Button variant="outline" className={`w-full gap-2 border-border ${isRTL ? "flex-row-reverse justify-end" : "justify-start"}`}>
              <Package className="w-4 h-4" />
              {t("nav.trackOrder")}
            </Button>
            <Button asChild className="w-full bg-primary hover:bg-primary/90">
              <Link to="/quote-request">{t("nav.getQuote")}</Link>
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;