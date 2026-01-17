import { MessageCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const WhatsAppButton = () => {
  const { isRTL } = useLanguage();
  const phoneNumber = "905551234567";
  const message = isRTL 
    ? "مرحباً! أنا مهتم بخدمات الشحن والخدمات اللوجستية الخاصة بكم."
    : "Hello! I'm interested in your logistics services.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed bottom-6 z-50 w-12 h-12 sm:w-14 sm:h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 group ${
        isRTL ? "left-4 sm:left-6" : "right-4 sm:right-6"
      }`}
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
      
      {/* Tooltip */}
      <span className={`absolute px-3 py-2 bg-card rounded-lg text-sm text-foreground whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-border shadow-lg hidden sm:block ${
        isRTL ? "left-full ml-3" : "right-full mr-3"
      }`}>
        {isRTL ? "تحدث معنا" : "Chat with us"}
      </span>
      
      {/* Pulse effect */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25" />
    </a>
  );
};

export default WhatsAppButton;