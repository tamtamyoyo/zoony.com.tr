import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import zoonyLogo from "@/assets/zoony-logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { t, isRTL } = useLanguage();

  const quickLinks = [
    { name: t("nav.home"), path: "/" },
    { name: t("nav.services"), path: "/services" },
    { name: t("nav.turkeySourcing"), path: "/turkey-sourcing" },
    { name: t("nav.news"), path: "/news" },
    { name: t("nav.catalogs"), path: "/catalogs" },
    { name: t("nav.blog"), path: "/blog" },
    { name: t("nav.certifications"), path: "/certifications" },
    { name: t("nav.about"), path: "/about" },
    { name: t("nav.contact"), path: "/contact" },
    { name: t("nav.portal"), path: "/portal" },
  ];

  const services = [
    t("services.productSourcing.title"),
    t("services.internationalShipping.title"),
    t("services.customsClearance.title"),
    t("services.inspectionServices.title"),
    t("servicePages.consulting.badge"),
    t("servicePages.qualityControl.badge"),
  ];

  const brands = ["Digitaj", "Zoony.net", "Biznessli", "Hajatek", "Yaryt"];

  return (
    <footer className="bg-secondary border-t border-border" dir={isRTL ? "rtl" : "ltr"}>
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-6 flex flex-col items-center md:items-start">
            <Link to="/" className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
              <img 
                src={zoonyLogo} 
                alt="Zoony Group Logo" 
                className="h-12 w-auto"
              />
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed text-center md:text-left">
              {t("footer.description")}
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center md:text-left">
            <h4 className="text-foreground font-semibold mb-6">{t("footer.quickLinks")}</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="text-center md:text-left">
            <h4 className="text-foreground font-semibold mb-6">{t("footer.ourServices")}</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-muted-foreground text-sm">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="text-center md:text-left">
            <h4 className="text-foreground font-semibold mb-6">{t("footer.contactUs")}</h4>
            <ul className="space-y-4">
              <li className={`flex items-start gap-3 justify-center md:justify-start ${isRTL ? "flex-row-reverse text-right" : ""}`}>
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-muted-foreground text-sm">
                  {t("footer.location")}
                </span>
              </li>
              <li className={`flex items-center gap-3 justify-center md:justify-start ${isRTL ? "flex-row-reverse" : ""}`}>
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <a href="tel:+902125551234" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  +90 212 555 1234
                </a>
              </li>
              <li className={`flex items-center gap-3 justify-center md:justify-start ${isRTL ? "flex-row-reverse" : ""}`}>
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a href="mailto:info@zoony.com.tr" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  info@zoony.com.tr
                </a>
              </li>
            </ul>

            {/* Brands */}
            <div className="mt-8">
              <h5 className="text-foreground font-medium mb-3 text-sm">{t("footer.ourBrands")}</h5>
              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                {brands.map((brand) => (
                  <span
                    key={brand}
                    className="px-3 py-1 bg-muted rounded-full text-xs text-muted-foreground"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={`mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 ${isRTL ? "md:flex-row-reverse" : ""}`}>
          <p className="text-muted-foreground text-sm">
            © {currentYear} {t("footer.copyright")}
          </p>
          <div className={`flex gap-6 ${isRTL ? "flex-row-reverse" : ""}`}>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">
              {t("footer.privacy")}
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">
              {t("footer.terms")}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
