import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Language = "en" | "ar" | "tr";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, variables?: Record<string, string | number>) => string;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem("zoony-language");
    return (saved as Language) || "en";
  });

  const isRTL = language === "ar";

  useEffect(() => {
    localStorage.setItem("zoony-language", language);
    document.documentElement.dir = isRTL ? "rtl" : "ltr";
    document.documentElement.lang = language;
  }, [language, isRTL]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string, variables?: Record<string, string | number>): string => {
    const keys = key.split(".");
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let value: any = translations[language];

    for (const k of keys) {
      if (value && typeof value === "object" && k in value) {
        value = value[k];
      } else {
        return key;
      }
    }

    if (typeof value !== "string") return key;

    let translated = value;
    if (variables) {
      Object.entries(variables).forEach(([k, v]) => {
        translated = translated.replace(new RegExp(`\\{${k}\\}`, "g"), String(v));
      });
    }

    return translated;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const translations: Record<Language, Record<string, any>> = {
  en: {
  "nav": {
    "home": "Home",
    "services": "Services",
    "turkeySourcing": "Sourcing",
    "blog": "Blog",
    "certifications": "Certifications",
    "about": "About",
    "contact": "Contact",
    "portal": "Client Portal",
    "trackOrder": "Track Order",
    "getQuote": "Get a Quote",
    "viewAllServices": "View All Services",
    "catalogs": "Catalogs",
    "news": "News",
    "more": "More",
    "backToArticles": "Back to Articles",
    "postNotFound": "Post Not Found",
    "postNotFoundDesc": "The article you're looking for doesn't exist or database not connected.",
    "returnToBlog": "Return to Blog"
  },
  "quoteRequest": {
    "title": "Get Your Turkey Quote Fast.",
    "subtitle": "Our team will get back to you within 24 hours.",
    "badge": "Instant API",
    "selectService": "Select Your Service",
    "selectServiceDesc": "What can we help you ship or source today?",
    "provideContext": "Provide Details",
    "provideContextDesc": "Detailed specifications help us get the best prices.",
    "finalContact": "Final Contact Info",
    "finalContactDesc": "Where should our team send your personalized quote?",
    "sourcing": "Product Sourcing",
    "sourcingDesc": "Find reliable Turkish manufacturers.",
    "shipping": "Global Shipping",
    "shippingDesc": "Air, sea, and land logistics.",
    "inspection": "Quality Control",
    "inspectionDesc": "Factory audits and inspections.",
    "customs": "Customs Clearance",
    "customsDesc": "Smooth cross-border transit.",
    "consulting": "Trade Consulting",
    "consultingDesc": "Market entry strategies.",
    "submit": "Submit Request",
    "submitting": "Encrypting data...",
    "successTitle": "Submission Secured!",
    "successDesc": "Your specifications have been logged. Our logistics experts will contact you within 24 hours.",
    "newRequest": "Submit New Request",
    "back": "Back",
    "continue": "Continue",
    "placeholder_sourcing": "Describe the products you are looking for, including specifications, materials, quantities...",
    "fields": {
      "productDesc": "Product Description",
      "targetPrice": "Target Price Range",
      "originCity": "Origin City (Turkey)",
      "destination": "Destination",
      "weight": "Total Weight (kg)",
      "volume": "Total Volume (CBM)",
      "productType": "Product Type",
      "factoryLocation": "Factory Location",
      "projectLayout": "Project Layout",
      "hsCodes": "HS Codes",
      "port": "Port of Entry",
      "fullName": "Full Name",
      "email": "Email Address",
      "company": "Company Name",
      "phone": "Phone / WhatsApp"
    },
    "successToast": "Quote request submitted successfully!",
    "error": {
      "requiredFields": "Please fill out your critical contact information.",
      "invalidEmail": "Please enter a valid email address.",
      "invalidPhone": "Please enter a valid phone number.",
      "saveFailed": "An error occurred while saving. Make sure your database exists!",
      "networkError": "Network error submitting quote."
    }
  },
  "catalogsPage": {
    "title": "Product Catalogs",
    "subtitle": "Browse our extensive portfolio of verified Turkish suppliers and featured manufacturers.",
    "noCatalogs": "No catalogs available at this time.",
    "download": "Download PDF",
    "viewDetails": "View Details",
    "badge": "Digital Library"
  },
  "newsPage": {
    "title": "Global Trade News",
    "subtitle": "Real-time updates sourced from trusted international logistics networks and Turkish trade ministries.",
    "noNews": "No news available at this time.",
    "badge": "Live Feed",
    "readSource": "Read Source"
  },
  "blog": {
    "badge": "Insights & Updates",
    "title": "Trade Insights & Industry News",
    "subtitle": "Stay informed with the latest articles about Turkish trade, sourcing strategies, and logistics trends.",
    "searchPlaceholder": "Search articles...",
    "readMore": "Read More",
    "noResults": "No articles found matching your search.",
    "newsletter": {
      "title": "Subscribe to Our Newsletter",
      "subtitle": "Get the latest trade insights and sourcing tips delivered to your inbox.",
      "placeholder": "Enter your email",
      "button": "Subscribe"
    }
  },
  "pricingCalculator": {
    "pageTitle": "Pricing Calculator",
    "badge": "Cost Estimation",
    "title": "Logistics",
    "titleHighlight": "Calculator",
    "subtitle": "Get an instant estimate of shipping costs from Turkey based on weight and volume.",
    "formTitle": "Estimate Your Costs",
    "weightLabel": "Total Weight (kg)",
    "volumeLabel": "Total Volume (CBM)",
    "calculate": "Calculate",
    "result": "Estimated Shipping Cost",
    "disclaimer": "*This is an approximate estimate and does not include customs duties, insurance, or specific location fees.",
    "getQuote": "Get a Detailed Quote"
  },
  "whatsapp": {
    "chat": "Chat with us"
  },
  "pricingPage": {
    "title": "Transparent Pricing for Turkish Trade",
    "subtitle": "Choose the sourcing and logistics plan that fits your business volume and needs. No hidden fees.",
    "calculatorBtn": "Try Our Pricing Calculator",
    "mostPopular": "Most Popular",
    "getStarted": "Get Started",
    "plans": {
      "basic": {
        "name": "Basic Sourcing",
        "target": "Small Businesses",
        "desc": "Ideal for businesses looking for initial supplier matching.",
        "features": [
          "Up to 3 verified suppliers",
          "Basic background check",
          "Initial price negotiations",
          "Standard support"
        ]
      },
      "comp": {
        "name": "Comprehensive Sourcing",
        "target": "Growing Importers",
        "desc": "A full, end-to-end sourcing solution for mid-size volumes.",
        "features": [
          "Up to 10 verified suppliers",
          "Full factory audits",
          "Strong price negotiations",
          "Sample consolidation & shipping",
          "Priority 24/7 support"
        ]
      },
      "ent": {
        "name": "Enterprise Logistics",
        "target": "Large-scale Operations",
        "desc": "Custom supply chain management for enterprise volumes.",
        "features": [
          "Unlimited supplier sourcing",
          "Dedicated account manager",
          "Full quality control & inspection",
          "Inclusive global shipping",
          "Customs clearance included",
          "Strategic market consulting"
        ]
      }
    }
  },
  "toolsPage": {
    "title": "Free Tools",
    "subtitle": "A suite of powerful tools to help you with sourcing and shipping from Turkey.",
    "useTool": "Use Tool",
    "currency": {
      "title": "Currency Tools",
      "desc": "Track live exchange rates for Turkish Lira and other major currencies."
    },
    "tracking": {
      "title": "Shipment Tracking",
      "desc": "Track your shipments from Turkey to your final destination in real-time."
    },
    "pricing": {
      "title": "Pricing Calculator",
      "desc": "Calculate estimated costs for sourcing products from Turkey."
    },
    "cbm": {
      "title": "CBM Calculator",
      "desc": "Calculate the cubic volume of your shipment to estimate shipping costs."
    }
  },
  "teamPage": {
    "title": "Our Team",
    "subtitle": "The experts behind Zoony Group's international trade operations and global logistics.",
    "badge": "Our Experts",
    "roles": {
      "ceo": "CEO & Founder",
      "logistics": "Head of Logistics Operations",
      "sourcing": "Sourcing Manager",
      "customs": "Customs Expert",
      "quality": "Quality Control Manager",
      "relations": "Client Relations Manager"
    },
    "bios": {
      "ceo": "Over 20 years of experience in international trade and Turkish manufacturing sectors.",
      "logistics": "Expert in supply chain optimization and multi-modal freight network management.",
      "sourcing": "Specializes in supplier verification and factory auditing across Turkey.",
      "quality": "Ensures all exports meet the highest international ISO standards.",
      "customs": "Navigates complex customs regulations for seamless trade.",
      "relations": "Dedicated to providing 24/7 support for our international partners."
    }
  },
  "faqPage": {
    "title": "Frequently Asked Questions",
    "subtitle": "Everything you need to know about sourcing from Turkey and global logistics.",
    "badge": "Knowledge Base"
  },
  "hero": {
    "badge": "Your Gateway to Turkish Trade Excellence",
    "title": "Premium Sourcing &",
    "titleHighlight": "Global Logistics from Turkey",
    "subtitle": "Connecting you directly with Turkey's finest manufacturers. From product sourcing to worldwide delivery, Zoony Group is your strategic partner in international trade.",
    "getStarted": "Get Started",
    "exploreServices": "Explore Services"
  },
  "stats": {
    "yearsExperience": "Years Experience",
    "countriesServed": "Countries Served",
    "shipmentsDelivered": "Shipments Delivered",
    "clientSatisfaction": "Client Satisfaction"
  },
  "turkey": {
    "sectionTitle": "Why Source from Turkey",
    "sectionSubtitle": "Strategic Location & Premium Quality",
    "description": "Turkey's unique position bridging Europe and Asia, combined with world-class manufacturing capabilities, makes it your ideal sourcing destination.",
    "stats": {
      "title": "Turkey Trade Statistics",
      "exportVolume": "Export Volume",
      "manufacturingRank": "Manufacturing Hub Rank",
      "textileRank": "Textile Production",
      "tradePartners": "Trade Partners",
      "europe": "Europe",
      "world": "World"
    },
    "location": {
      "title": "Strategic Location",
      "desc": "Gateway between Europe and Asia with access to 1.5 billion consumers"
    },
    "manufacturing": {
      "title": "Premium Manufacturing",
      "desc": "World-renowned quality in textiles, marble, furniture, and machinery"
    },
    "trade": {
      "title": "Trade Agreements",
      "desc": "Free trade access to 70+ countries including EU customs union"
    },
    "cost": {
      "title": "Competitive Costs",
      "desc": "High-quality products at competitive prices with fast shipping times"
    }
  },
  "expertise": {
    "sectionTitle": "Turkey Sourcing Expertise",
    "sectionSubtitle": "Product Categories We Excel In",
    "categories": {
      "textiles": {
        "title": "Textiles & Apparel",
        "desc": "Premium Turkish cotton and fashion",
        "products": [
          "Cotton Fabrics",
          "Ready-to-Wear",
          "Home Textiles",
          "Industrial Textiles"
        ]
      },
      "marble": {
        "title": "Marble & Natural Stone",
        "desc": "World-famous Turkish travertine and marble",
        "products": [
          "Travertine",
          "Marble Slabs",
          "Onyx",
          "Limestone"
        ]
      },
      "furniture": {
        "title": "Furniture & Home Decor",
        "desc": "Quality craftsmanship and design",
        "products": [
          "Home Furniture",
          "Office Furniture",
          "Hotel Furniture",
          "Outdoor Furniture"
        ]
      },
      "machinery": {
        "title": "Industrial Machinery",
        "desc": "Advanced manufacturing equipment",
        "products": [
          "Food Processing",
          "Textile Machinery",
          "Packaging",
          "Construction Equipment"
        ]
      },
      "food": {
        "title": "Food & Agriculture",
        "desc": "Fresh produce and processed foods",
        "products": [
          "Dried Fruits",
          "Nuts",
          "Olive Oil",
          "Dairy Products"
        ]
      },
      "automotive": {
        "title": "Automotive Parts",
        "desc": "OEM and aftermarket components",
        "products": [
          "OEM Parts",
          "Aftermarket",
          "Accessories",
          "Commercial Vehicle Parts"
        ]
      }
    }
  },
  "services": {
    "sectionLabel": "What We Offer",
    "sectionTitle": "Comprehensive Logistics Solutions",
    "sectionSubtitle": "From sourcing to delivery, we handle every step of your supply chain with expertise and precision.",
    "learnMore": "Learn More",
    "productSourcing": {
      "title": "Product Sourcing",
      "description": "Access premium products from trusted Turkish manufacturers with our expert sourcing network.",
      "features": [
        "Turkish supplier network",
        "Quality verification",
        "Competitive pricing"
      ]
    },
    "internationalShipping": {
      "title": "International Shipping",
      "description": "Seamless freight solutions across air, sea, and land routes with real-time tracking.",
      "features": [
        "Multi-modal transport",
        "Door-to-door delivery",
        "Insurance coverage"
      ]
    },
    "inspectionServices": {
      "title": "Inspection Services",
      "description": "Comprehensive quality control ensuring your products meet the highest standards.",
      "features": [
        "Pre-shipment inspection",
        "Factory audits",
        "Detailed reports"
      ]
    },
    "customsClearance": {
      "title": "Customs Clearance",
      "description": "Expert handling of all documentation and regulatory requirements for smooth imports.",
      "features": [
        "Documentation support",
        "Tariff optimization",
        "Compliance expertise"
      ]
    }
  },
  "whyUs": {
    "sectionLabel": "Why Zoony Group",
    "sectionTitle": "Built on Trust, Driven by Excellence",
    "sectionSubtitle": "For over 15 years, we've been helping businesses navigate the complexities of international trade from Turkey. Our commitment to quality and client satisfaction sets us apart.",
    "qualityCommitment": {
      "title": "Quality Commitment",
      "desc": "ISO 9001:2015 certified operations ensuring the highest standards in every shipment."
    },
    "clientRelationships": {
      "title": "Client Relationships",
      "desc": "Building lasting partnerships through transparent communication and dedicated support."
    },
    "innovation": {
      "title": "Innovation",
      "desc": "Leveraging cutting-edge technology for efficient tracking and logistics optimization."
    },
    "globalReach": {
      "title": "Global Reach",
      "desc": "Extensive network spanning continents for seamless international operations."
    }
  },
  "certifications": {
    "title": "Our Certifications",
    "viewAll": "View All Certifications",
    "quality": "Quality Management",
    "environmental": "Environmental Management",
    "safety": "Occupational Health & Safety"
  },
  "servicesHome": {
    "sectionLabel": "What We Offer",
    "sectionTitle": "Comprehensive Logistics Solutions",
    "sectionSubtitle": "From sourcing to delivery, we handle every step of your supply chain with expertise and precision.",
    "learnMore": "Learn More",
    "productSourcing": {
      "title": "Product Sourcing",
      "description": "Access premium products from trusted Turkish manufacturers with our expert sourcing network.",
      "features": [
        "Turkish supplier network",
        "Quality verification",
        "Competitive pricing"
      ]
    },
    "internationalShipping": {
      "title": "International Shipping",
      "description": "Seamless freight solutions across air, sea, and land routes with real-time tracking.",
      "features": [
        "Multi-modal transport",
        "Door-to-door delivery",
        "Insurance coverage"
      ]
    },
    "inspectionServices": {
      "title": "Inspection Services",
      "description": "Comprehensive quality control ensuring your products meet the highest standards.",
      "features": [
        "Pre-shipment inspection",
        "Factory audits",
        "Detailed reports"
      ]
    },
    "customsClearance": {
      "title": "Customs Clearance",
      "description": "Expert handling of all documentation and regulatory requirements for smooth imports.",
      "features": [
        "Documentation support",
        "Tariff optimization",
        "Compliance expertise"
      ]
    }
  },
  "about": {
    "badge": "About Us",
    "title": "The Zoony Group Story",
    "subtitle": "15+ years of bridging businesses with global markets through reliable logistics solutions.",
    "mission": {
      "title": "Our Mission",
      "desc": "To empower businesses worldwide by providing seamless, reliable, and innovative logistics solutions that drive growth and success."
    },
    "vision": {
      "title": "Our Vision",
      "desc": "To be the most trusted global logistics partner, recognized for excellence, innovation, and unwavering commitment to client success."
    },
    "values": {
      "excellence": {
        "title": "Excellence",
        "desc": "Striving for the highest standards in every operation."
      },
      "integrity": {
        "title": "Integrity",
        "desc": "Building trust through transparency and ethical practices."
      },
      "innovation": {
        "title": "Innovation",
        "desc": "Embracing technology to deliver smarter solutions."
      },
      "globalReach": {
        "title": "Global Reach",
        "desc": "Connecting businesses across continents seamlessly."
      }
    },
    "stats": {
      "countries": "Countries",
      "teamMembers": "Team Members",
      "shipments": "Shipments"
    }
  },
  "servicesPage": {
    "badge": "Our Services",
    "title": "End-to-End Logistics Solutions",
    "subtitle": "From sourcing to final delivery, we provide comprehensive services tailored to your business needs.",
    "productSourcing": {
      "title": "Product Sourcing",
      "desc": "Access premium products from trusted manufacturers worldwide.",
      "features": [
        "Global supplier network",
        "Quality verification",
        "Competitive pricing",
        "Sample management",
        "Supplier audits"
      ]
    },
    "seaFreight": {
      "title": "Sea Freight",
      "desc": "Cost-effective ocean shipping for large cargo volumes.",
      "features": [
        "FCL & LCL options",
        "Global port coverage",
        "Real-time tracking",
        "Cargo insurance",
        "Consolidation services"
      ]
    },
    "airFreight": {
      "title": "Air Freight",
      "desc": "Fast and reliable air cargo for time-sensitive shipments.",
      "features": [
        "Express delivery",
        "Temperature control",
        "Dangerous goods",
        "Charter services",
        "Airport-to-airport"
      ]
    },
    "landTransport": {
      "title": "Land Transport",
      "desc": "Efficient road and rail logistics across continents.",
      "features": [
        "Cross-border transport",
        "FTL & LTL options",
        "Last-mile delivery",
        "Temperature control",
        "GPS tracking"
      ]
    },
    "inspection": {
      "title": "Inspection Services",
      "desc": "Comprehensive quality control at every stage.",
      "features": [
        "Pre-shipment inspection",
        "During production checks",
        "Factory audits",
        "Lab testing",
        "Detailed reports"
      ]
    },
    "customs": {
      "title": "Customs Clearance",
      "desc": "Expert handling of documentation and regulatory compliance.",
      "features": [
        "Import/export documentation",
        "Tariff classification",
        "Duty optimization",
        "Regulatory compliance",
        "Bonded warehousing"
      ]
    },
    "warehousing": {
      "title": "Warehousing",
      "desc": "Secure storage with inventory management.",
      "features": [
        "Climate-controlled storage",
        "Inventory management",
        "Pick and pack",
        "Cross-docking",
        "Value-added services"
      ]
    },
    "cta": {
      "title": "Need a Custom Solution?",
      "desc": "Contact our team to discuss your specific requirements.",
      "button": "Get a Quote"
    }
  },
  "contact": {
    "badge": "Get in Touch",
    "title": "Contact Us",
    "subtitle": "Ready to optimize your logistics? Let's discuss how we can help your business.",
    "form": {
      "title": "Send us a Message",
      "name": "Your Name",
      "namePlaceholder": "Enter your name",
      "email": "Email Address",
      "emailPlaceholder": "Enter your email",
      "phone": "Phone Number",
      "phonePlaceholder": "Enter your phone",
      "company": "Company Name",
      "companyPlaceholder": "Enter company name",
      "message": "Your Message",
      "messagePlaceholder": "How can we help you?",
      "submit": "Send Message"
    },
    "info": {
      "title": "Contact Information",
      "address": {
        "label": "Address"
      },
      "phone": {
        "label": "Phone"
      },
      "email": {
        "label": "Email"
      }
    },
    "hours": {
      "title": "Business Hours",
      "weekdays": "Monday - Friday: 9:00 AM - 6:00 PM",
      "saturday": "Saturday: 10:00 AM - 2:00 PM"
    },
    "success": {
      "title": "Message Sent!",
      "desc": "We'll get back to you within 24 hours."
    },
    "error": {
      "title": "Error",
      "invalidEmail": "Please enter a valid email address.",
      "invalidPhone": "Please enter a valid phone number.",
      "sendFailed": "Failed to send message. Please try again later."
    }
  },
  "certificationsPage": {
    "badge": "Trust & Compliance",
    "title": "Our Certifications",
    "subtitle": "Industry-recognized certifications that demonstrate our commitment to excellence.",
    "iso9001": {
      "desc": "Quality Management System",
      "details": "Demonstrates our commitment to consistent quality and continuous improvement."
    },
    "iso14001": {
      "desc": "Environmental Management",
      "details": "Ensures environmentally responsible operations and sustainable practices."
    },
    "iso45001": {
      "desc": "Occupational Health & Safety",
      "details": "Prioritizing the safety and well-being of our team and partners."
    }
  },
  "brands": {
    "sectionLabel": "Our Ecosystem",
    "sectionTitle": "Zoony Group Brands",
    "sectionSubtitle": "A diverse portfolio of specialized companies working together to serve your every need."
  },
  "faq": {
    "sectionLabel": "FAQ",
    "sectionTitle": "Frequently Asked Questions",
    "questions": {
      "shipping": {
        "q": "What shipping methods do you offer?",
        "a": "We offer comprehensive shipping solutions including air freight, sea freight, land transport, and multi-modal combinations. Our team will recommend the most cost-effective and time-efficient option based on your specific requirements."
      },
      "tracking": {
        "q": "How can I track my shipment?",
        "a": "You can track your shipment in real-time using our online tracking system. Simply enter your tracking ID on our website or contact our customer service team for updates."
      },
      "customs": {
        "q": "What are your customs clearance services?",
        "a": "We handle all aspects of customs clearance including documentation preparation, tariff classification, duty calculation, and regulatory compliance. Our experts ensure smooth and efficient clearance at all ports."
      },
      "insurance": {
        "q": "Do you provide insurance for shipments?",
        "a": "Yes, we offer comprehensive cargo insurance options to protect your goods during transit. Coverage can be customized based on the value and nature of your shipment."
      },
      "inspection": {
        "q": "What quality inspection services do you offer?",
        "a": "Our inspection services include pre-shipment inspection, during production inspection, container loading supervision, and factory audits. We provide detailed reports with photos and measurements."
      }
    }
  },
  "cta": {
    "title": "Ready to Source from Turkey?",
    "subtitle": "Join hundreds of businesses that trust Zoony Group for their Turkish sourcing and international shipping needs.",
    "getQuote": "Get a Free Quote",
    "callUs": "Call Us Now"
  },
  "tracking": {
    "title": "Track Your Shipment",
    "subtitle": "Enter your tracking ID to get real-time updates on your shipment status.",
    "placeholder": "Enter your tracking ID",
    "button": "Track Shipment",
    "steps": {
      "ordered": "Order Placed",
      "processing": "Processing",
      "shipped": "Shipped",
      "customs": "Customs",
      "delivered": "Delivered"
    },
    "descriptions": {
      "ordered": "Your order has been received and is being processed",
      "inspection": "Quality inspection passed successfully",
      "transit": "Shipment is on its way to destination",
      "customs": "Awaiting customs processing",
      "delivered": "Shipment has been delivered successfully",
      "notFound": "Shipment tracking ID not found. Please verify the ID or contact support."
    }
  },
  "footer": {
    "location": "Istanbul, Turkey",
    "description": "Your trusted partner in Turkish sourcing and global logistics. We bridge continents with reliable shipping, sourcing, and customs solutions.",
    "quickLinks": "Quick Links",
    "ourServices": "Our Services",
    "contactUs": "Contact Us",
    "ourBrands": "Our Brands",
    "copyright": "Zoony Group. All rights reserved.",
    "privacy": "Privacy Policy",
    "terms": "Terms of Service"
  },
  "notFound": {
    "title": "Page Not Found",
    "description": "The page you're looking for doesn't exist or has been moved.",
    "backHome": "Back to Home",
    "goBack": "Go Back"
  },
  "testimonials": {
    "sectionLabel": "Client Success Stories",
    "sectionTitle": "Trusted by Businesses Worldwide"
  },
  "process": {
    "sectionLabel": "How It Works",
    "sectionTitle": "Your Journey with Zoony",
    "steps": {
      "quote": {
        "title": "Request Quote",
        "desc": "Tell us what you need and get a personalized quote"
      },
      "sourcing": {
        "title": "Product Sourcing",
        "desc": "We find the best Turkish manufacturers for you"
      },
      "inspection": {
        "title": "Quality Inspection",
        "desc": "Rigorous quality control before shipping"
      },
      "shipping": {
        "title": "Shipping",
        "desc": "Safe and efficient transport worldwide"
      },
      "customs": {
        "title": "Customs Clearance",
        "desc": "Hassle-free customs processing"
      },
      "delivery": {
        "title": "Delivery",
        "desc": "On-time delivery to your doorstep"
      }
    }
  },
  "ports": {
    "sectionLabel": "Turkish Trade Hubs",
    "sectionTitle": "Major Ports & Industrial Zones",
    "istanbul": {
      "name": "Istanbul",
      "desc": "Turkey's largest port and trade center"
    },
    "izmir": {
      "name": "Izmir",
      "desc": "Major Aegean port for exports"
    },
    "mersin": {
      "name": "Mersin",
      "desc": "Mediterranean gateway"
    },
    "bursa": {
      "name": "Bursa",
      "desc": "Industrial manufacturing hub"
    }
  },
  "sourcing": {
    "hero": {
      "badge": "Premium Turkish Products",
      "title": "Source Quality Products",
      "titleHighlight": "Directly from Turkey",
      "subtitle": "Connect with verified Turkish manufacturers and suppliers. Get competitive pricing, quality assurance, and reliable shipping all in one place.",
      "requestQuote": "Request a Quote",
      "browseCategories": "Browse Categories"
    },
    "stats": {
      "suppliers": "Verified Suppliers",
      "cities": "Turkish Cities",
      "factories": "Partner Factories",
      "satisfaction": "Client Satisfaction"
    },
    "categories": {
      "label": "Product Categories",
      "title": "What We Can Source for You",
      "subtitle": "From textiles to machinery, we have established relationships with Turkey's leading manufacturers."
    },
    "network": {
      "label": "Our Network",
      "title": "Extensive Supplier Network Across Turkey",
      "description": "We have built strong relationships with manufacturers and suppliers across all major industrial regions of Turkey, ensuring you get the best products at competitive prices.",
      "feature1": {
        "title": "Verified Manufacturers",
        "desc": "All suppliers undergo rigorous verification and quality audits"
      },
      "feature2": {
        "title": "Nationwide Coverage",
        "desc": "Access to suppliers in all major Turkish industrial zones"
      },
      "feature3": {
        "title": "Quality Certified",
        "desc": "ISO certified factories with international quality standards"
      }
    },
    "form": {
      "label": "Get Started",
      "title": "Request a Sourcing Quote",
      "subtitle": "Tell us what you're looking for and our team will find the best Turkish suppliers for you.",
      "name": "Full Name",
      "email": "Email Address",
      "company": "Company Name",
      "phone": "Phone Number",
      "category": "Product Category",
      "selectCategory": "Select a category",
      "quantity": "Estimated Quantity",
      "quantityPlaceholder": "e.g., 1000 units, 5 containers",
      "message": "Product Requirements",
      "messagePlaceholder": "Describe the products you're looking for, specifications, target price, etc.",
      "submit": "Submit Quote Request",
      "success": "Quote Request Submitted!",
      "successDesc": "Our sourcing team will contact you within 24 hours."
    },
    "contact": {
      "location": "Head Office",
      "phone": "Phone",
      "email": "Email"
    }
  },
  "portal": {
    "welcome": "Welcome back!",
    "welcomeDesc": "Manage your orders, track shipments, and update your account.",
    "logout": "Logout",
    "loginSuccess": "Login Successful",
    "loginSuccessDesc": "Welcome to your client portal.",
    "logoutSuccess": "Logged Out",
    "logoutSuccessDesc": "You have been successfully logged out.",
    "login": {
      "title": "Client Portal Login",
      "subtitle": "Access your orders, shipments, and account details.",
      "email": "Email Address",
      "emailPlaceholder": "Enter your email",
      "password": "Password",
      "passwordPlaceholder": "Enter your password",
      "button": "Sign In",
      "noAccount": "Don't have an account?",
      "contactUs": "Contact us",
      "demoNote": "Demo mode: Enter any email and password to access the portal."
    },
    "stats": {
      "totalOrders": "Total Orders",
      "inTransit": "In Transit",
      "delivered": "Delivered",
      "processing": "Processing"
    },
    "tabs": {
      "orders": "Orders",
      "shipments": "Shipments",
      "account": "Account"
    },
    "status": {
      "processing": "Processing",
      "shipped": "Shipped",
      "customs": "At Customs",
      "delivered": "Delivered",
      "in_transit": "In Transit",
      "out_for_delivery": "Out for Delivery"
    },
    "orders": {
      "title": "Your Orders",
      "subtitle": "View and manage all your orders.",
      "viewDetails": "View",
      "invoice": "Invoice"
    },
    "shipments": {
      "title": "Shipment Tracking",
      "subtitle": "Track your shipments in real-time.",
      "origin": "Origin",
      "destination": "Destination",
      "currentLocation": "Current Location",
      "carrier": "Carrier",
      "eta": "Est. Delivery"
    },
    "account": {
      "title": "Account Settings",
      "subtitle": "Update your personal and company information.",
      "fullName": "Full Name",
      "email": "Email",
      "company": "Company Name",
      "phone": "Phone Number",
      "save": "Save Changes"
    },
    "mode": {
      "demo": "Demo Mode (Mock Database)",
      "live": "Live Connection (Supabase Connected)"
    }
  },
  "servicePages": {
    "sourcing": {
      "badge": "Product Sourcing",
      "title": "Source Premium Products from",
      "titleHighlight": "Turkey",
      "subtitle": "Connect with verified Turkish manufacturers. We handle supplier verification, price negotiation, and sample management - delivering quality products at competitive prices.",
      "getStarted": "Get Started",
      "browseCategories": "Browse Categories",
      "stats": {
        "suppliers": "Verified Suppliers",
        "categories": "Product Categories",
        "successRate": "Success Rate",
        "responseTime": "Response Time"
      },
      "features": {
        "title": "Why Choose Our Sourcing",
        "manufacturers": {
          "title": "Verified Manufacturers",
          "desc": "Access to 500+ verified Turkish manufacturers across all industries"
        },
        "research": {
          "title": "Product Research",
          "desc": "In-depth market research and product specification matching"
        },
        "verification": {
          "title": "Supplier Verification",
          "desc": "Comprehensive background checks and factory audits"
        },
        "negotiation": {
          "title": "Negotiation Support",
          "desc": "Expert negotiation to secure the best prices and terms"
        },
        "samples": {
          "title": "Sample Management",
          "desc": "Efficient sample procurement and quality evaluation"
        },
        "multiCategory": {
          "title": "Multi-category Expertise",
          "desc": "Textiles, marble, machinery, food products, and more"
        }
      },
      "process": {
        "title": "Our Sourcing Process",
        "step1": {
          "title": "Requirement Analysis",
          "desc": "We analyze your product specifications, quality standards, and budget requirements"
        },
        "step2": {
          "title": "Supplier Matching",
          "desc": "Our team identifies and shortlists the best matching Turkish manufacturers"
        },
        "step3": {
          "title": "Verification & Audit",
          "desc": "We conduct thorough factory audits and supplier verification"
        },
        "step4": {
          "title": "Sample & Pricing",
          "desc": "We manage sample procurement and negotiate competitive pricing"
        },
        "step5": {
          "title": "Order Placement",
          "desc": "Seamless order placement with full transparency and support"
        }
      }
    },
    "inspection": {
      "badge": "Quality Inspection",
      "title": "Comprehensive Quality",
      "titleHighlight": "Inspection Services",
      "subtitle": "Protect your investments with thorough quality control. Our certified inspectors ensure every shipment meets your exact specifications.",
      "getStarted": "Schedule Inspection",
      "learnMore": "Learn More",
      "stats": {
        "inspections": "Inspections Completed",
        "factories": "Factories Audited",
        "accuracy": "Accuracy Rate",
        "turnaround": "Report Turnaround"
      },
      "types": {
        "title": "Inspection Types",
        "preProduction": {
          "title": "Pre-Production",
          "desc": "Verify materials, components, and production readiness"
        },
        "during": {
          "title": "During Production",
          "desc": "Monitor quality throughout the manufacturing process"
        },
        "preShipment": {
          "title": "Pre-Shipment",
          "desc": "Final inspection before goods leave the factory"
        },
        "container": {
          "title": "Container Loading",
          "desc": "Supervision of proper loading and packaging"
        },
        "factory": {
          "title": "Factory Audit",
          "desc": "Comprehensive assessment of supplier capabilities"
        },
        "lab": {
          "title": "Lab Testing",
          "desc": "Material and product testing for compliance"
        }
      },
      "benefits": {
        "title": "Why Inspect with Us",
        "certified": {
          "title": "Certified Inspectors",
          "desc": "Experienced professionals with industry certifications"
        },
        "detailed": {
          "title": "Detailed Reports",
          "desc": "Photo-rich reports with measurements and analysis"
        },
        "fast": {
          "title": "Fast Turnaround",
          "desc": "Reports delivered within 24-48 hours"
        },
        "global": {
          "title": "Global Coverage",
          "desc": "Inspection services across Turkey and beyond"
        }
      }
    },
    "shipping": {
      "badge": "International Shipping",
      "title": "Global Freight",
      "titleHighlight": "Solutions",
      "subtitle": "Seamless shipping from Turkey to anywhere in the world. Sea, air, and land freight with real-time tracking and competitive rates.",
      "getQuote": "Get a Quote",
      "trackShipment": "Track Shipment",
      "stats": {
        "shipments": "Annual Shipments",
        "countries": "Countries Served",
        "onTime": "On-Time Delivery",
        "partners": "Carrier Partners"
      },
      "modes": {
        "title": "Shipping Options",
        "sea": {
          "title": "Sea Freight",
          "desc": "Cost-effective ocean shipping for large volumes. FCL and LCL options available."
        },
        "air": {
          "title": "Air Freight",
          "desc": "Express delivery for time-sensitive cargo. Door-to-door service."
        },
        "land": {
          "title": "Land Transport",
          "desc": "Efficient road and rail logistics across Europe and Middle East."
        },
        "multimodal": {
          "title": "Multimodal",
          "desc": "Combined transport solutions for optimal cost and time efficiency."
        }
      },
      "features": {
        "title": "Why Ship with Us",
        "tracking": {
          "title": "Real-Time Tracking",
          "desc": "24/7 visibility of your cargo location and status"
        },
        "insurance": {
          "title": "Cargo Insurance",
          "desc": "Comprehensive coverage for peace of mind"
        },
        "customs": {
          "title": "Customs Support",
          "desc": "Expert handling of documentation and clearance"
        },
        "rates": {
          "title": "Competitive Rates",
          "desc": "Best rates through our carrier partnerships"
        }
      }
    },
    "customs": {
      "badge": "Customs Clearance",
      "title": "Expert Customs",
      "titleHighlight": "Clearance Services",
      "subtitle": "Navigate complex import/export regulations with confidence. Our customs experts ensure smooth, compliant, and efficient clearance.",
      "getStarted": "Get Started",
      "contactUs": "Contact Us",
      "stats": {
        "clearances": "Annual Clearances",
        "countries": "Countries Covered",
        "compliance": "Compliance Rate",
        "savings": "Duty Savings"
      },
      "services": {
        "title": "Our Services",
        "documentation": {
          "title": "Documentation",
          "desc": "Complete preparation of all import/export documents"
        },
        "classification": {
          "title": "Tariff Classification",
          "desc": "Accurate HS code classification for optimal duties"
        },
        "valuation": {
          "title": "Customs Valuation",
          "desc": "Proper valuation to ensure compliance and minimize costs"
        },
        "compliance": {
          "title": "Regulatory Compliance",
          "desc": "Navigation of trade regulations and requirements"
        },
        "bonded": {
          "title": "Bonded Warehousing",
          "desc": "Secure storage with deferred duty payment"
        },
        "consulting": {
          "title": "Trade Consulting",
          "desc": "Strategic advice on trade agreements and optimization"
        }
      },
      "benefits": {
        "title": "Why Choose Us",
        "expertise": {
          "title": "Expert Team",
          "desc": "Licensed customs brokers with years of experience"
        },
        "speed": {
          "title": "Fast Clearance",
          "desc": "Expedited processing to minimize delays"
        },
        "savings": {
          "title": "Cost Optimization",
          "desc": "Maximize duty savings through proper classification"
        },
        "support": {
          "title": "24/7 Support",
          "desc": "Round-the-clock assistance for urgent clearances"
        }
      }
    },
    "consulting": {
      "badge": "Business Consulting",
      "title": "Strategic Guidance in",
      "titleHighlight": "Turkey",
      "subtitle": "Navigate the complexities of the Turkish market with confidence. Our consulting team offers actionable insights and tailored strategies to ensure your business success.",
      "contact": "Contact Advisors",
      "features": {
        "title": "Our Approach",
        "marketResearch": {
          "title": "Market Research",
          "desc": "In-depth analysis of the Turkish market to identify opportunities and risks."
        },
        "growthStrategy": {
          "title": "Growth Strategy",
          "desc": "Customized business strategies for successful market entry in Turkey."
        },
        "feasibility": {
          "title": "Feasibility Studies",
          "desc": "Comprehensive studies for your investments and sourcing operations."
        },
        "legal": {
          "title": "Legal & Compliance",
          "desc": "Guidance on local regulations, corporate setup, and taxation."
        },
        "matching": {
          "title": "Business Matching",
          "desc": "Connecting you with reliable local partners and distributors."
        }
      }
    },
    "qualityControl": {
      "badge": "Quality Assurance",
      "title": "Rigorous Quality Control in",
      "titleHighlight": "Turkey",
      "subtitle": "Protect your brand reputation with our certified quality inspectors. We ensure your products manufactured in Turkey adhere strictly to international quality standards.",
      "book": "Book an Inspection",
      "features": {
        "title": "Our Offerings",
        "preProduction": {
          "title": "Pre-Production Inspection",
          "desc": "Verifying materials and components before manufacturing begins in Turkey."
        },
        "during": {
          "title": "During Production Check",
          "desc": "Monitoring the production process to catch any deviations early."
        },
        "preShipment": {
          "title": "Pre-Shipment Inspection",
          "desc": "Rigorous final checks to guarantee your products meet required standards."
        },
        "loading": {
          "title": "Container Loading Supervision",
          "desc": "Ensuring proper handling and secure loading into shipping containers."
        },
        "factory": {
          "title": "Factory Audits",
          "desc": "Comprehensive assessment of the supplier's manufacturing capabilities."
        }
      }
    }
  }
},
  ar: {
  "nav": {
    "home": "الرئيسية",
    "services": "الخدمات",
    "turkeySourcing": "التوريد من تركيا",
    "blog": "المدونة",
    "certifications": "الشهادات",
    "about": "من نحن",
    "contact": "اتصل بنا",
    "portal": "بوابة العملاء",
    "trackOrder": "تتبع الطلب",
    "getQuote": "احصل على عرض سعر",
    "viewAllServices": "عرض جميع الخدمات",
    "catalogs": "الكتالوجات",
    "news": "الأخبار",
    "more": "المزيد",
    "backToArticles": "العودة للمقالات",
    "postNotFound": "المقال غير موجود",
    "postNotFoundDesc": "المقال الذي تبحث عنه غير موجود أو قاعدة البيانات غير متصلة.",
    "returnToBlog": "العودة للمدونة"
  },
  "quoteRequest": {
    "title": "احصل على سعرك في تركيا بسرعة.",
    "badge": "واجهة برمجة تطبيقات فورية",
    "selectService": "اختر خدمتك",
    "selectServiceDesc": "ما الذي يمكننا مساعدتك في نقله أو توريده اليوم؟",
    "provideContext": "قدم التفاصيل",
    "provideContextDesc": "تساعدنا المواصفات التفصيلية في الحصول على أفضل الأسعار.",
    "finalContact": "معلومات الاتصال النهائية",
    "finalContactDesc": "أين يجب أن يرسل فريقنا عرض السعر المخصص لك؟",
    "sourcing": "توريد المنتجات",
    "sourcingDesc": "ابحث عن مصنعين أتراك موثوقين.",
    "shipping": "الشحن العالمي",
    "shippingDesc": "الخدمات اللوجستية الجوية والبحرية والبرية.",
    "inspection": "مراقبة الجودة",
    "inspectionDesc": "عمليات تدقيق المصانع والتفتيش.",
    "customs": "التخليص الجمركي",
    "customsDesc": "انتقال سلس عبر الحدود.",
    "consulting": "الاستشارات التجارية",
    "consultingDesc": "استراتيجيات دخول السوق.",
    "submit": "إرسال الطلب",
    "submitting": "تشفير البيانات...",
    "successTitle": "تم تأمين الإرسال!",
    "successDesc": "تم تسجيل مواصفاتك في قاعدة بياناتنا. سيتصل بك خبراء اللوجستيات لدينا في غضون 24 ساعة.",
    "newRequest": "طلب عرض سعر جديد",
    "back": "رجوع",
    "continue": "متابعة",
    "fields": {
      "productDesc": "وصف المنتج",
      "targetPrice": "نطاق السعر المستهدف",
      "originCity": "مدينة المنشأ (تركيا)",
      "destination": "الوجهة",
      "weight": "الوزن الإجمالي (كجم)",
      "volume": "الحجم الإجمالي (CBM)",
      "productType": "نوع المنتج",
      "factoryLocation": "موقع المصنع",
      "projectLayout": "تخطيط المشروع",
      "hsCodes": "رموز النظام المنسق (HS)",
      "port": "الميناء",
      "fullName": "الاسم الكامل",
      "email": "البريد الإلكتروني",
      "company": "اسم الشركة",
      "phone": "الهاتف / واتساب"
    },
    "subtitle": "سيتواصل معك فريقنا في غضون 24 ساعة.",
    "placeholder_sourcing": "صف المنتجات التي تبحث عنها، بما في ذلك المواصفات والمواد والكميات...",
    "successToast": "تم إرسال طلب عرض السعر بنجاح!",
    "error": {
      "requiredFields": "يرجى ملء معلومات الاتصال الهامة الخاصة بك.",
      "invalidEmail": "يرجى إدخال بريد إلكتروني صالح.",
      "invalidPhone": "يرجى إدخال رقم هاتف صالح.",
      "saveFailed": "حدث خطأ أثناء الحفظ. تأكد من وجود قاعدة البيانات الخاصة بك!",
      "networkError": "خطأ في الشبكة أثناء إرسال عرض السعر."
    }
  },
  "catalogsPage": {
    "title": "كتالوجات المنتجات",
    "subtitle": "تصفح محفظتنا الواسعة من الموردين الأتراك المعتمدين والمصنعين المميزين.",
    "noCatalogs": "لا توجد كتالوجات متاحة حالياً.",
    "download": "تحميل PDF",
    "viewDetails": "عرض التفاصيل",
    "badge": "المكتبة الرقمية"
  },
  "newsPage": {
    "title": "أخبار التجارة العالمية",
    "subtitle": "تحديثات في الوقت الفعلي مأخوذة من شبكات لوجستية دولية موثوقة ووزارات التجارة التركية.",
    "noNews": "في انتظار تجميع الأخبار عبر RSS.",
    "badge": "تغذية RSS مباشرة",
    "readSource": "اقرأ المصدر"
  },
  "blog": {
    "badge": "رؤى وتحديثات",
    "title": "رؤى تجارية وأخبار الصناعة",
    "subtitle": "ابق على اطلاع بأحدث المقالات حول التجارة التركية واستراتيجيات التوريد واتجاهات الخدمات اللوجستية.",
    "searchPlaceholder": "ابحث في المقالات...",
    "readMore": "اقرأ المزيد",
    "noResults": "لم يتم العثور على مقالات مطابقة لبحثك.",
    "newsletter": {
      "title": "اشترك في نشرتنا الإخبارية",
      "subtitle": "احصل على أحدث الرؤى التجارية ونصائح التوريد في بريدك.",
      "placeholder": "أدخل بريدك الإلكتروني",
      "button": "اشترك"
    }
  },
  "pricingCalculator": {
    "pageTitle": "حاسبة الأسعار",
    "badge": "تقدير التكلفة",
    "title": "حاسبة",
    "titleHighlight": "اللوجستيات",
    "subtitle": "احصل على تقدير فوري لتكاليف الشحن من تركيا بناءً على الوزن والحجم.",
    "formTitle": "تقدير تكاليفك",
    "weightLabel": "الوزن الإجمالي (كجم)",
    "volumeLabel": "الحجم الإجمالي (CBM)",
    "calculate": "احسب",
    "result": "تكلفة الشحن التقديرية",
    "disclaimer": "*هذا تقدير تقريبي ولا يشمل الرسوم الجمركية أو التأمين أو رسوم الموقع المحددة.",
    "getQuote": "احصل على عرض سعر مفصل"
  },
  "whatsapp": {
    "chat": "تحدث معنا"
  },
  "pricingPage": {
    "title": "تسعير شفاف للتجارة التركية",
    "subtitle": "اختر خطة التوريد والخدمات اللوجستية المناسبة لحجم ونياجات عملك. لا توجد رسوم خفية.",
    "calculatorBtn": "جرب حاسبة الأسعار لدينا",
    "mostPopular": "الأكثر شعبية",
    "getStarted": "ابدأ الآن",
    "plans": {
      "basic": {
        "name": "التوريد الأساسي",
        "target": "الأعمال الصغيرة",
        "desc": "مثالي للشركات التي تبحث عن مطابقة أولية للموردين.",
        "features": [
          "ما يصل إلى 3 موردين معتمدين",
          "فحص خلفية أساسي",
          "مفاوضات سعر أولية",
          "دعم قياسي"
        ]
      },
      "comp": {
        "name": "التوريد الشامل",
        "target": "المستوردين المتنامين",
        "desc": "حل توريد كامل وشامل للأحجام المتوسطة.",
        "features": [
          "ما يصل إلى 10 موردين معتمدين",
          "عمليات تدقيق مصنع شاملة",
          "مفاوضات سعر قوية",
          "تجميع العينات والشحن",
          "دعم ذو أولوية 24/7"
        ]
      },
      "ent": {
        "name": "الخدمات اللوجستية للمؤسسات",
        "target": "العمليات واسعة النطاق",
        "desc": "إدارة سلسلة التوريد المخصصة لأحجام المؤسسات.",
        "features": [
          "توريد موردين غير محدود",
          "مدير حساب مخصص",
          "مراقبة جودة وتفتيش كامل",
          "شحن عالمي شامل",
          "التخليص الجمركي مشمول",
          "استشارات سوق استراتيجية"
        ]
      }
    }
  },
  "toolsPage": {
    "title": "أدوات مجانية",
    "subtitle": "مجموعة من الأدوات القوية لمساعدتك في التوريد والشحن من تركيا.",
    "useTool": "استخدم الأداة",
    "currency": {
      "title": "أدوات العملة",
      "desc": "تتبع أسعار الصرف الحية لليرة التركية والعملات الرئيسية الأخرى."
    },
    "tracking": {
      "title": "تتبع الشحنات",
      "desc": "تتبع شحناتك من تركيا إلى وجهتك النهائية في الوقت الفعلي."
    },
    "pricing": {
      "title": "حاسبة الأسعار",
      "desc": "احسب التكاليف التقديرية لتوريد المنتجات من تركيا."
    },
    "cbm": {
      "title": "حاسبة CBM",
      "desc": "احسب الحجم (CBM) لشحنتك لتقدير تكاليف الشحن."
    }
  },
  "teamPage": {
    "title": "فريقنا",
    "subtitle": "الخبراء وراء عمليات التجارة العالمية والخدمات اللوجستية لزووني جروب.",
    "badge": "خبراؤنا",
    "roles": {
      "ceo": "الرئيس التنفيذي والمؤسس",
      "logistics": "رئيس العمليات اللوجستية",
      "sourcing": "مدير التوريد",
      "customs": "خبير جمركي",
      "quality": "مدير مراقبة الجودة",
      "relations": "مدير علاقات العملاء"
    },
    "bios": {
      "ceo": "أكثر من 20 عاماً من الخبرة في التجارة الدولية وقطاعات التصنيع التركية.",
      "logistics": "خبير في تحسين سلاسل التوريد وإدارة شبكات الشحن متعددة الوسائط.",
      "sourcing": "متخصص في التحقق من الموردين وتدقيق المصانع في جميع أنحاء تركيا.",
      "quality": "يضمن أن جميع الصادرات تلبي أعلى المعايير الدولية ISO.",
      "customs": "ملاحة اللوائح الجمركية المعقدة للتجارة السلسة.",
      "relations": "مكرس لتقديم دعم على مدار الساعة لشركائنا الدوليين."
    }
  },
  "faqPage": {
    "title": "الأسئلة الشائعة",
    "subtitle": "كل ما تحتاج لمعرفته حول التوريد من تركيا والخدمات اللوجستية العالمية.",
    "badge": "قاعدة المعرفة"
  },
  "hero": {
    "badge": "بوابتك إلى التميز التجاري التركي",
    "title": "التوريد المتميز و",
    "titleHighlight": "الخدمات اللوجستية العالمية من تركيا",
    "subtitle": "نربطك مباشرة بأفضل المصنعين في تركيا. من توريد المنتجات إلى التوصيل العالمي، زووني جروب شريكك الاستراتيجي في التجارة الدولية.",
    "getStarted": "ابدأ الآن",
    "exploreServices": "استكشف الخدمات"
  },
  "stats": {
    "yearsExperience": "سنوات الخبرة",
    "countriesServed": "دولة نخدمها",
    "shipmentsDelivered": "شحنة تم توصيلها",
    "clientSatisfaction": "رضا العملاء"
  },
  "turkey": {
    "sectionTitle": "لماذا التوريد من تركيا",
    "sectionSubtitle": "موقع استراتيجي وجودة متميزة",
    "description": "موقع تركيا الفريد الذي يربط أوروبا وآسيا، مع إمكانيات تصنيعية عالمية المستوى، يجعلها وجهتك المثالية للتوريد.",
    "stats": {
      "title": "إحصائيات التجارة التركية",
      "exportVolume": "حجم التصدير",
      "manufacturingRank": "ترتيب مركز التصنيع",
      "textileRank": "إنتاج المنسوجات",
      "tradePartners": "الشركاء التجاريون",
      "europe": "أوروبا",
      "world": "العالم"
    },
    "location": {
      "title": "موقع استراتيجي",
      "desc": "بوابة بين أوروبا وآسيا مع وصول لـ 1.5 مليار مستهلك"
    },
    "manufacturing": {
      "title": "تصنيع متميز",
      "desc": "جودة عالمية في المنسوجات والرخام والأثاث والآلات"
    },
    "trade": {
      "title": "اتفاقيات تجارية",
      "desc": "وصول تجاري حر لأكثر من 70 دولة بما فيها الاتحاد الجمركي الأوروبي"
    },
    "cost": {
      "title": "تكاليف تنافسية",
      "desc": "منتجات عالية الجودة بأسعار تنافسية مع أوقات شحن سريعة"
    }
  },
  "expertise": {
    "sectionTitle": "خبرة التوريد من تركيا",
    "sectionSubtitle": "فئات المنتجات التي نتميز فيها",
    "categories": {
      "textiles": {
        "title": "المنسوجات والملابس",
        "desc": "القطن التركي الفاخر والأزياء",
        "products": [
          "الأقمشة القطنية",
          "الملابس الجاهزة",
          "المنسوجات المنزلية",
          "المنسوجات الصناعية"
        ]
      },
      "marble": {
        "title": "الرخام والحجر الطبيعي",
        "desc": "الترافرتين والرخام التركي الشهير عالمياً",
        "products": [
          "ترافرتين",
          "ألواح الرخام",
          "أونيكس",
          "الحجر الجيري"
        ]
      },
      "furniture": {
        "title": "الأثاث والديكور المنزلي",
        "desc": "حرفية وتصميم عالي الجودة",
        "products": [
          "أثاث منزلي",
          "أثاث مكتبي",
          "أثاث فندقي",
          "أثاث خارجي"
        ]
      },
      "machinery": {
        "title": "الآلات الصناعية",
        "desc": "معدات التصنيع المتقدمة",
        "products": [
          "معالجة الأغذية",
          "آلات النسيج",
          "التعبئة والتغليف",
          "معدات البناء"
        ]
      },
      "food": {
        "title": "الأغذية والزراعة",
        "desc": "المنتجات الطازجة والأطعمة المصنعة",
        "products": [
          "الفواكه المجففة",
          "المكسرات",
          "زيت الزيتون",
          "منتجات الألبان"
        ]
      },
      "automotive": {
        "title": "قطع غيار السيارات",
        "desc": "قطع أصلية وما بعد البيع",
        "products": [
          "قطع غيار OEM",
          "ما بعد البيع",
          "الإكسسوارات",
          "قطع المركبات التجارية"
        ]
      }
    }
  },
  "services": {
    "sectionLabel": "ما نقدمه",
    "sectionTitle": "حلول لوجستية شاملة",
    "sectionSubtitle": "من التوريد إلى التوصيل، نتعامل مع كل خطوة في سلسلة التوريد بخبرة ودقة.",
    "learnMore": "اعرف المزيد",
    "productSourcing": {
      "title": "توريد المنتجات",
      "description": "الوصول إلى منتجات متميزة من المصنعين الأتراك الموثوقين عبر شبكة التوريد المتخصصة لدينا.",
      "features": [
        "شبكة موردين تركية",
        "التحقق من الجودة",
        "أسعار تنافسية"
      ]
    },
    "internationalShipping": {
      "title": "الشحن الدولي",
      "description": "حلول شحن سلسة عبر الطرق الجوية والبحرية والبرية مع التتبع في الوقت الفعلي.",
      "features": [
        "نقل متعدد الوسائط",
        "توصيل من الباب للباب",
        "تغطية تأمينية"
      ]
    },
    "inspectionServices": {
      "title": "خدمات الفحص",
      "description": "مراقبة جودة شاملة لضمان أن منتجاتك تلبي أعلى المعايير.",
      "features": [
        "فحص ما قبل الشحن",
        "تدقيق المصانع",
        "تقارير مفصلة"
      ]
    },
    "customsClearance": {
      "title": "التخليص الجمركي",
      "description": "التعامل المتخصص مع جميع الوثائق والمتطلبات التنظيمية للاستيراد السلس.",
      "features": [
        "دعم التوثيق",
        "تحسين التعريفات",
        "خبرة الامتثال"
      ]
    }
  },
  "whyUs": {
    "sectionLabel": "لماذا زووني جروب",
    "sectionTitle": "مبنية على الثقة، مدفوعة بالتميز",
    "sectionSubtitle": "لأكثر من 15 عاماً، نساعد الشركات في التغلب على تعقيدات التجارة الدولية من تركيا. التزامنا بالجودة ورضا العملاء يميزنا.",
    "qualityCommitment": {
      "title": "الالتزام بالجودة",
      "desc": "عمليات معتمدة بشهادة ISO 9001:2015 تضمن أعلى المعايير في كل شحنة."
    },
    "clientRelationships": {
      "title": "علاقات العملاء",
      "desc": "بناء شراكات دائمة من خلال التواصل الشفاف والدعم المخصص."
    },
    "innovation": {
      "title": "الابتكار",
      "desc": "استخدام أحدث التقنيات للتتبع الفعال وتحسين الخدمات اللوجستية."
    },
    "globalReach": {
      "title": "الانتشار العالمي",
      "desc": "شبكة واسعة تمتد عبر القارات لعمليات دولية سلسة."
    }
  },
  "certifications": {
    "title": "شهاداتنا",
    "viewAll": "عرض جميع الشهادات",
    "quality": "إدارة الجودة",
    "environmental": "الإدارة البيئية",
    "safety": "الصحة والسلامة المهنية"
  },
  "brands": {
    "sectionLabel": "نظامنا البيئي",
    "sectionTitle": "علامات زووني جروب التجارية",
    "sectionSubtitle": "محفظة متنوعة من الشركات المتخصصة تعمل معاً لخدمة كل احتياجاتك."
  },
  "faq": {
    "sectionLabel": "الأسئلة الشائعة",
    "sectionTitle": "الأسئلة المتكررة",
    "questions": {
      "shipping": {
        "q": "ما هي طرق الشحن التي تقدمونها؟",
        "a": "نقدم حلول شحن شاملة تشمل الشحن الجوي والبحري والبري والنقل متعدد الوسائط. سيوصي فريقنا بالخيار الأكثر فعالية من حيث التكلفة والوقت بناءً على متطلباتك المحددة."
      },
      "tracking": {
        "q": "كيف يمكنني تتبع شحنتي؟",
        "a": "يمكنك تتبع شحنتك في الوقت الفعلي باستخدام نظام التتبع عبر الإنترنت. ما عليك سوى إدخال رقم التتبع على موقعنا أو الاتصال بفريق خدمة العملاء للحصول على التحديثات."
      },
      "customs": {
        "q": "ما هي خدمات التخليص الجمركي؟",
        "a": "نتعامل مع جميع جوانب التخليص الجمركي بما في ذلك إعداد الوثائق وتصنيف التعريفات وحساب الرسوم والامتثال التنظيمي. يضمن خبراؤنا التخليص السلس والفعال في جميع الموانئ."
      },
      "insurance": {
        "q": "هل توفرون التأمين على الشحنات؟",
        "a": "نعم، نقدم خيارات تأمين شامل للبضائع لحماية سلعك أثناء النقل. يمكن تخصيص التغطية بناءً على قيمة وطبيعة شحنتك."
      },
      "inspection": {
        "q": "ما هي خدمات فحص الجودة التي تقدمونها؟",
        "a": "تشمل خدمات الفحص لدينا فحص ما قبل الشحن وفحص أثناء الإنتاج والإشراف على تحميل الحاويات وتدقيق المصانع. نقدم تقارير مفصلة مع صور وقياسات."
      }
    }
  },
  "cta": {
    "title": "مستعد للتوريد من تركيا؟",
    "subtitle": "انضم إلى مئات الشركات التي تثق في زووني جروب لاحتياجات التوريد التركي والشحن الدولي.",
    "getQuote": "احصل على عرض سعر مجاني",
    "callUs": "اتصل بنا الآن"
  },
  "tracking": {
    "title": "تتبع شحنتك",
    "subtitle": "أدخل رقم التتبع للحصول على تحديثات فورية عن حالة شحنتك.",
    "placeholder": "أدخل رقم التتبع",
    "button": "تتبع الشحنة",
    "steps": {
      "ordered": "تم الطلب",
      "processing": "قيد المعالجة",
      "shipped": "تم الشحن",
      "customs": "الجمارك",
      "delivered": "تم التوصيل"
    },
    "descriptions": {
      "ordered": "تم استلام طلبك وهو قيد المعالجة",
      "inspection": "تم اجتياز فحص الجودة بنجاح",
      "transit": "الشحنة في طريقها إلى وجهتها",
      "customs": "في انتظار التخليص الجمركي",
      "delivered": "تم تسليم الشحنة بنجاح",
      "notFound": "لم يتم العثور على رقم التتبع. يرجى التحقق من الرقم أو الاتصال بالدعم."
    }
  },
  "footer": {
    "location": "إسطنبول، تركيا",
    "description": "شريكك الموثوق في التوريد التركي والخدمات اللوجستية العالمية. نربط القارات بحلول شحن وتوريد وجمارك موثوقة.",
    "quickLinks": "روابط سريعة",
    "ourServices": "خدماتنا",
    "contactUs": "اتصل بنا",
    "ourBrands": "علاماتنا التجارية",
    "copyright": "زووني جروب. جميع الحقوق محفوظة.",
    "privacy": "سياسة الخصوصية",
    "terms": "شروط الخدمة"
  },
  "notFound": {
    "title": "الصفحة غير موجودة",
    "description": "الصفحة التي تبحث عنها غير موجودة أو تم نقلها.",
    "backHome": "العودة للرئيسية",
    "goBack": "رجوع"
  },
  "testimonials": {
    "sectionLabel": "قصص نجاح العملاء",
    "sectionTitle": "موثوق من قبل الشركات حول العالم"
  },
  "process": {
    "sectionLabel": "كيف نعمل",
    "sectionTitle": "رحلتك مع زووني",
    "steps": {
      "quote": {
        "title": "طلب عرض سعر",
        "desc": "أخبرنا بما تحتاجه واحصل على عرض مخصص"
      },
      "sourcing": {
        "title": "توريد المنتجات",
        "desc": "نجد لك أفضل المصنعين الأتراك"
      },
      "inspection": {
        "title": "فحص الجودة",
        "desc": "مراقبة جودة صارمة قبل الشحن"
      },
      "shipping": {
        "title": "الشحن",
        "desc": "نقل آمن وفعال حول العالم"
      },
      "customs": {
        "title": "التخليص الجمركي",
        "desc": "معالجة جمركية خالية من المتاعب"
      },
      "delivery": {
        "title": "التوصيل",
        "desc": "توصيل في الوقت المحدد إلى بابك"
      }
    }
  },
  "ports": {
    "sectionLabel": "مراكز التجارة التركية",
    "sectionTitle": "الموانئ الرئيسية والمناطق الصناعية",
    "istanbul": {
      "name": "إسطنبول",
      "desc": "أكبر ميناء ومركز تجاري في تركيا"
    },
    "izmir": {
      "name": "إزمير",
      "desc": "ميناء بحر إيجة الرئيسي للتصدير"
    },
    "mersin": {
      "name": "مرسين",
      "desc": "بوابة البحر المتوسط"
    },
    "bursa": {
      "name": "بورصة",
      "desc": "مركز التصنيع الصناعي"
    }
  },
  "sourcing": {
    "hero": {
      "badge": "منتجات تركية متميزة",
      "title": "احصل على منتجات عالية الجودة",
      "titleHighlight": "مباشرة من تركيا",
      "subtitle": "تواصل مع المصنعين والموردين الأتراك المعتمدين. احصل على أسعار تنافسية وضمان الجودة والشحن الموثوق في مكان واحد.",
      "requestQuote": "اطلب عرض سعر",
      "browseCategories": "تصفح الفئات"
    },
    "stats": {
      "suppliers": "موردين معتمدين",
      "cities": "مدينة تركية",
      "factories": "مصنع شريك",
      "satisfaction": "رضا العملاء"
    },
    "categories": {
      "label": "فئات المنتجات",
      "title": "ما يمكننا توريده لك",
      "subtitle": "من المنسوجات إلى الآلات، لدينا علاقات راسخة مع كبار المصنعين في تركيا."
    },
    "network": {
      "label": "شبكتنا",
      "title": "شبكة موردين واسعة عبر تركيا",
      "description": "بنينا علاقات قوية مع المصنعين والموردين في جميع المناطق الصناعية الرئيسية في تركيا، مما يضمن لك الحصول على أفضل المنتجات بأسعار تنافسية.",
      "feature1": {
        "title": "مصنعون معتمدون",
        "desc": "يخضع جميع الموردين لعمليات تحقق صارمة وتدقيق جودة"
      },
      "feature2": {
        "title": "تغطية وطنية",
        "desc": "الوصول إلى الموردين في جميع المناطق الصناعية التركية الرئيسية"
      },
      "feature3": {
        "title": "شهادات جودة",
        "desc": "مصانع معتمدة بمعايير الجودة الدولية ISO"
      }
    },
    "form": {
      "label": "ابدأ الآن",
      "title": "اطلب عرض سعر للتوريد",
      "subtitle": "أخبرنا بما تبحث عنه وسيجد فريقنا أفضل الموردين الأتراك لك.",
      "name": "الاسم الكامل",
      "email": "البريد الإلكتروني",
      "company": "اسم الشركة",
      "phone": "رقم الهاتف",
      "category": "فئة المنتج",
      "selectCategory": "اختر فئة",
      "quantity": "الكمية التقديرية",
      "quantityPlaceholder": "مثال: 1000 وحدة، 5 حاويات",
      "message": "متطلبات المنتج",
      "messagePlaceholder": "صف المنتجات التي تبحث عنها، المواصفات، السعر المستهدف، إلخ.",
      "submit": "إرسال طلب عرض السعر",
      "success": "تم إرسال طلب عرض السعر!",
      "successDesc": "سيتواصل معك فريق التوريد خلال 24 ساعة."
    },
    "contact": {
      "location": "المكتب الرئيسي",
      "phone": "الهاتف",
      "email": "البريد الإلكتروني"
    }
  },
  "portal": {
    "welcome": "مرحباً بعودتك!",
    "welcomeDesc": "أدر طلباتك وتتبع الشحنات وحدث حسابك.",
    "logout": "تسجيل الخروج",
    "loginSuccess": "تم تسجيل الدخول بنجاح",
    "loginSuccessDesc": "مرحباً بك في بوابة العملاء.",
    "logoutSuccess": "تم تسجيل الخروج",
    "logoutSuccessDesc": "تم تسجيل خروجك بنجاح.",
    "login": {
      "title": "تسجيل دخول بوابة العملاء",
      "subtitle": "الوصول إلى طلباتك وشحناتك وتفاصيل حسابك.",
      "email": "البريد الإلكتروني",
      "emailPlaceholder": "أدخل بريدك الإلكتروني",
      "password": "كلمة المرور",
      "passwordPlaceholder": "أدخل كلمة المرور",
      "button": "تسجيل الدخول",
      "noAccount": "ليس لديك حساب؟",
      "contactUs": "تواصل معنا",
      "demoNote": "وضع تجريبي: أدخل أي بريد وكلمة مرور للوصول للبوابة."
    },
    "stats": {
      "totalOrders": "إجمالي الطلبات",
      "inTransit": "في الطريق",
      "delivered": "تم التوصيل",
      "processing": "قيد المعالجة"
    },
    "tabs": {
      "orders": "الطلبات",
      "shipments": "الشحنات",
      "account": "الحساب"
    },
    "status": {
      "processing": "قيد المعالجة",
      "shipped": "تم الشحن",
      "customs": "في الجمارك",
      "delivered": "تم التوصيل",
      "in_transit": "في الطريق",
      "out_for_delivery": "خارج للتوصيل"
    },
    "orders": {
      "title": "طلباتك",
      "subtitle": "عرض وإدارة جميع طلباتك.",
      "viewDetails": "عرض",
      "invoice": "الفاتورة"
    },
    "shipments": {
      "title": "تتبع الشحنات",
      "subtitle": "تتبع شحناتك في الوقت الفعلي.",
      "origin": "المصدر",
      "destination": "الوجهة",
      "currentLocation": "الموقع الحالي",
      "carrier": "شركة الشحن",
      "eta": "التوصيل المتوقع"
    },
    "account": {
      "title": "إعدادات الحساب",
      "subtitle": "تحديث معلوماتك الشخصية ومعلومات الشركة.",
      "fullName": "الاسم الكامل",
      "email": "البريد الإلكتروني",
      "company": "اسم الشركة",
      "phone": "رقم الهاتف",
      "save": "حفظ التغييرات"
    },
    "mode": {
      "demo": "وضع تجريبي (قاعدة بيانات افتراضية)",
      "live": "اتصال مباشر (متصل بـ Supabase)"
    }
  },
  "servicePages": {
    "sourcing": {
      "badge": "توريد المنتجات",
      "title": "احصل على منتجات متميزة من",
      "titleHighlight": "تركيا",
      "subtitle": "تواصل مع المصنعين الأتراك المعتمدين. نتعامل مع التحقق من الموردين والتفاوض على الأسعار وإدارة العينات - نقدم منتجات عالية الجودة بأسعار تنافسية.",
      "getStarted": "ابدأ الآن",
      "browseCategories": "تصفح الفئات",
      "stats": {
        "suppliers": "موردين معتمدين",
        "categories": "فئات المنتجات",
        "successRate": "نسبة النجاح",
        "responseTime": "وقت الاستجابة"
      },
      "features": {
        "title": "لماذا تختار توريدنا",
        "manufacturers": {
          "title": "مصنعون معتمدون",
          "desc": "الوصول لأكثر من 500 مصنع تركي معتمد في جميع الصناعات"
        },
        "research": {
          "title": "بحث المنتجات",
          "desc": "بحث سوقي معمق ومطابقة مواصفات المنتج"
        },
        "verification": {
          "title": "التحقق من الموردين",
          "desc": "فحوصات خلفية شاملة وتدقيق المصانع"
        },
        "negotiation": {
          "title": "دعم التفاوض",
          "desc": "تفاوض متخصص للحصول على أفضل الأسعار والشروط"
        },
        "samples": {
          "title": "إدارة العينات",
          "desc": "توريد عينات فعال وتقييم الجودة"
        },
        "multiCategory": {
          "title": "خبرة متعددة الفئات",
          "desc": "المنسوجات والرخام والآلات والمنتجات الغذائية والمزيد"
        }
      },
      "process": {
        "title": "عملية التوريد لدينا",
        "step1": {
          "title": "تحليل المتطلبات",
          "desc": "نحلل مواصفات منتجك ومعايير الجودة ومتطلبات الميزانية"
        },
        "step2": {
          "title": "مطابقة الموردين",
          "desc": "يحدد فريقنا ويختار أفضل المصنعين الأتراك المطابقين"
        },
        "step3": {
          "title": "التحقق والتدقيق",
          "desc": "نجري تدقيقاً شاملاً للمصانع والتحقق من الموردين"
        },
        "step4": {
          "title": "العينات والتسعير",
          "desc": "ندير توريد العينات ونتفاوض على أسعار تنافسية"
        },
        "step5": {
          "title": "تقديم الطلب",
          "desc": "تقديم طلب سلس مع شفافية كاملة ودعم"
        }
      }
    },
    "inspection": {
      "badge": "فحص الجودة",
      "title": "خدمات فحص",
      "titleHighlight": "الجودة الشاملة",
      "subtitle": "احمِ استثماراتك بمراقبة جودة شاملة. يضمن مفتشونا المعتمدون أن كل شحنة تلبي مواصفاتك بالضبط.",
      "getStarted": "جدول الفحص",
      "learnMore": "اعرف المزيد",
      "stats": {
        "inspections": "عمليات فحص مكتملة",
        "factories": "مصانع تم تدقيقها",
        "accuracy": "نسبة الدقة",
        "turnaround": "وقت التقرير"
      },
      "types": {
        "title": "أنواع الفحص",
        "preProduction": {
          "title": "ما قبل الإنتاج",
          "desc": "التحقق من المواد والمكونات وجاهزية الإنتاج"
        },
        "during": {
          "title": "أثناء الإنتاج",
          "desc": "مراقبة الجودة طوال عملية التصنيع"
        },
        "preShipment": {
          "title": "ما قبل الشحن",
          "desc": "الفحص النهائي قبل مغادرة البضائع للمصنع"
        },
        "container": {
          "title": "تحميل الحاوية",
          "desc": "الإشراف على التحميل والتعبئة الصحيحة"
        },
        "factory": {
          "title": "تدقيق المصنع",
          "desc": "تقييم شامل لقدرات المورد"
        },
        "lab": {
          "title": "الاختبار المعملي",
          "desc": "اختبار المواد والمنتجات للامتثال"
        }
      },
      "benefits": {
        "title": "لماذا تفحص معنا",
        "certified": {
          "title": "مفتشون معتمدون",
          "desc": "محترفون ذوو خبرة مع شهادات الصناعة"
        },
        "detailed": {
          "title": "تقارير مفصلة",
          "desc": "تقارير غنية بالصور مع القياسات والتحليل"
        },
        "fast": {
          "title": "سرعة التسليم",
          "desc": "تسليم التقارير خلال 24-48 ساعة"
        },
        "global": {
          "title": "تغطية عالمية",
          "desc": "خدمات الفحص عبر تركيا وما وراءها"
        }
      }
    },
    "shipping": {
      "badge": "الشحن الدولي",
      "title": "حلول الشحن",
      "titleHighlight": "العالمية",
      "subtitle": "شحن سلس من تركيا إلى أي مكان في العالم. شحن بحري وجوي وبري مع تتبع فوري وأسعار تنافسية.",
      "getQuote": "احصل على عرض سعر",
      "trackShipment": "تتبع الشحنة",
      "stats": {
        "shipments": "شحنات سنوية",
        "countries": "دولة نخدمها",
        "onTime": "توصيل في الوقت",
        "partners": "شركاء الشحن"
      },
      "modes": {
        "title": "خيارات الشحن",
        "sea": {
          "title": "الشحن البحري",
          "desc": "شحن بحري فعال التكلفة للكميات الكبيرة. خيارات FCL و LCL متاحة."
        },
        "air": {
          "title": "الشحن الجوي",
          "desc": "توصيل سريع للشحنات العاجلة. خدمة من الباب للباب."
        },
        "land": {
          "title": "النقل البري",
          "desc": "لوجستيات طرق وسكك فعالة عبر أوروبا والشرق الأوسط."
        },
        "multimodal": {
          "title": "متعدد الوسائط",
          "desc": "حلول نقل مشتركة لتحسين التكلفة والوقت."
        }
      },
      "features": {
        "title": "لماذا تشحن معنا",
        "tracking": {
          "title": "تتبع فوري",
          "desc": "رؤية موقع وحالة شحنتك على مدار الساعة"
        },
        "insurance": {
          "title": "تأمين البضائع",
          "desc": "تغطية شاملة لراحة بالك"
        },
        "customs": {
          "title": "دعم جمركي",
          "desc": "التعامل المتخصص مع التوثيق والتخليص"
        },
        "rates": {
          "title": "أسعار تنافسية",
          "desc": "أفضل الأسعار من خلال شراكاتنا مع شركات الشحن"
        }
      }
    },
    "customs": {
      "badge": "التخليص الجمركي",
      "title": "خدمات التخليص",
      "titleHighlight": "الجمركي المتخصصة",
      "subtitle": "تنقل في اللوائح المعقدة للاستيراد والتصدير بثقة. يضمن خبراء الجمارك لدينا تخليصاً سلساً ومتوافقاً وفعالاً.",
      "getStarted": "ابدأ الآن",
      "contactUs": "اتصل بنا",
      "stats": {
        "clearances": "تخليصات سنوية",
        "countries": "دول مغطاة",
        "compliance": "نسبة الامتثال",
        "savings": "توفير الرسوم"
      },
      "services": {
        "title": "خدماتنا",
        "documentation": {
          "title": "التوثيق",
          "desc": "إعداد كامل لجميع مستندات الاستيراد والتصدير"
        },
        "classification": {
          "title": "تصنيف التعريفة",
          "desc": "تصنيف دقيق لرمز HS للرسوم المثلى"
        },
        "valuation": {
          "title": "التقييم الجمركي",
          "desc": "تقييم صحيح لضمان الامتثال وتقليل التكاليف"
        },
        "compliance": {
          "title": "الامتثال التنظيمي",
          "desc": "التنقل في اللوائح والمتطلبات التجارية"
        },
        "bonded": {
          "title": "التخزين المستودعي",
          "desc": "تخزين آمن مع تأجيل دفع الرسوم"
        },
        "consulting": {
          "title": "استشارات التجارة",
          "desc": "نصائح استراتيجية حول الاتفاقيات التجارية والتحسين"
        }
      },
      "benefits": {
        "title": "لماذا تختارنا",
        "expertise": {
          "title": "فريق خبير",
          "desc": "مخلصون جمركيون مرخصون بسنوات من الخبرة"
        },
        "speed": {
          "title": "تخليص سريع",
          "desc": "معالجة معجلة لتقليل التأخيرات"
        },
        "savings": {
          "title": "تحسين التكاليف",
          "desc": "تعظيم توفير الرسوم من خلال التصنيف الصحيح"
        },
        "support": {
          "title": "دعم على مدار الساعة",
          "desc": "مساعدة على مدار الساعة للتخليصات العاجلة"
        }
      }
    },
    "consulting": {
      "badge": "الاستشارات التجارية",
      "title": "التوجيه الاستراتيجي في",
      "titleHighlight": "تركيا",
      "subtitle": "تنقل في تعقيدات السوق التركية بثقة. يقدم فريق الاستشارات لدينا رؤى قابلة للتنفيذ واستراتيجيات مخصصة لضمان نجاح عملك.",
      "contact": "اتصل بالمستشارين",
      "features": {
        "title": "نهجنا",
        "marketResearch": {
          "title": "أبحاث السوق",
          "desc": "تحليل متعمق للسوق التركية لتحديد الفرص والمخاطر."
        },
        "growthStrategy": {
          "title": "استراتيجية النمو",
          "desc": "استراتيجيات عمل مخصصة لدخول السوق التركية بنجاح."
        },
        "feasibility": {
          "title": "دراسات الجدوى",
          "desc": "دراسات شاملة لاستثماراتك وعمليات التوريد الخاصة بك."
        },
        "legal": {
          "title": "القانون والامتثال",
          "desc": "إرشادات حول اللوائح المحلية، وتأسيس الشركات، والضرائب."
        },
        "matching": {
          "title": "مطابقة الأعمال",
          "desc": "توصيلك بشركاء وموزعين محليين موثوقين."
        }
      }
    },
    "qualityControl": {
      "badge": "ضمان الجودة",
      "title": "رقابة صارمة على الجودة في",
      "titleHighlight": "تركيا",
      "subtitle": "احمِ سمعة علامتك التجارية من خلال مفتشي الجودة المعتمدين لدينا. نحن نضمن التزام منتجاتك المصنعة في تركيا بمعايير الجودة الدولية بشكل صارم.",
      "book": "حجز فحص",
      "features": {
        "title": "عروضنا",
        "preProduction": {
          "title": "فحص ما قبل الإنتاج",
          "desc": "التحقق من المواد والمكونات قبل بدء التصنيع في تركيا."
        },
        "during": {
          "title": "فحص أثناء الإنتاج",
          "desc": "مراقبة عملية الإنتاج لالتقاط أي انحرافات في وقت مبكر."
        },
        "preShipment": {
          "title": "فحص ما قبل الشحن",
          "desc": "فحوصات نهائية صارمة لضمان تلبية منتجاتك للمعايير المطلوبة."
        },
        "loading": {
          "title": "الإشراف على تحميل الحاويات",
          "desc": "ضمان المناولة السليمة والتحميل الآمن في حاويات الشحن."
        },
        "factory": {
          "title": "تدقيق المصانع",
          "desc": "تقييم شامل لقدرات التصنيع لدى المورد."
        }
      }
    }
  },
  "servicesHome": {
    "sectionLabel": "ما نقدمه",
    "sectionTitle": "حلول لوجستية شاملة",
    "sectionSubtitle": "من التوريد إلى التوصيل، نتعامل مع كل خطوة في سلسلة التوريد بخبرة ودقة.",
    "learnMore": "اعرف المزيد",
    "productSourcing": {
      "title": "توريد المنتجات",
      "description": "الوصول إلى منتجات متميزة من المصنعين الأتراك الموثوقين عبر شبكة التوريد المتخصصة لدينا.",
      "features": [
        "شبكة موردين تركية",
        "التحقق من الجودة",
        "أسعار تنافسية"
      ]
    },
    "internationalShipping": {
      "title": "الشحن الدولي",
      "description": "حلول شحن سلسة عبر الطرق الجوية والبحرية والبرية مع التتبع في الوقت الفعلي.",
      "features": [
        "نقل متعدد الوسائط",
        "توصيل من الباب للباب",
        "تغطية تأمينية"
      ]
    },
    "inspectionServices": {
      "title": "خدمات الفحص",
      "description": "مراقبة جودة شاملة لضمان أن منتجاتك تلبي أعلى المعايير.",
      "features": [
        "فحص ما قبل الشحن",
        "تدقيق المصانع",
        "تقارير مفصلة"
      ]
    },
    "customsClearance": {
      "title": "التخليص الجمركي",
      "description": "التعامل المتخصص مع جميع الوثائق والمتطلبات التنظيمية للاستيراد السلس.",
      "features": [
        "دعم التوثيق",
        "تحسين التعريفات",
        "خبرة الامتثال"
      ]
    }
  },
  "about": {
    "badge": "من نحن",
    "title": "قصة مجموعة زووني",
    "subtitle": "أكثر من 15 عاماً من ربط الشركات بالأسواق العالمية من خلال حلول لوجستية موثوقة.",
    "mission": {
      "title": "مهمتنا",
      "desc": "تمكين الشركات في جميع أنحاء العالم من خلال توفير حلول لوجستية سلسة ومثلى ومبتكرة تدفع النمو والنجاح."
    },
    "vision": {
      "title": "رؤيتنا",
      "desc": "أن نكون الشريك اللوجستي العالمي الأكثر موثوقية، والمعروف بالتميز والابتكار والالتزام الراسخ بنجاح العملاء."
    },
    "values": {
      "excellence": {
        "title": "التميز",
        "desc": "السعي لتحقيق أعلى المعايير في كل عملية."
      },
      "integrity": {
        "title": "النزاهة",
        "desc": "بناء الثقة من خلال الشفافية والممارسات الأخلاقية."
      },
      "innovation": {
        "title": "الابتكار",
        "desc": "تبني التكنولوجيا لتقديم حلول أكثر ذكاءً."
      },
      "globalReach": {
        "title": "الانتشار العالمي",
        "desc": "ربط الشركات عبر القارات بسلاسة."
      }
    },
    "stats": {
      "countries": "دولة",
      "teamMembers": "أعضاء الفريق",
      "shipments": "الشحنات"
    }
  },
  "servicesPage": {
    "badge": "خدماتنا",
    "title": "حلول لوجستية متكاملة من البداية للنهاية",
    "subtitle": "من التوريد إلى التسليم النهائي، نقدم خدمات شاملة مصممة خصيصاً لاحتياجات عملك.",
    "productSourcing": {
      "title": "توريد المنتجات",
      "desc": "الوصول إلى منتجات متميزة من الشركات المصنعة الموثوقة في جميع أنحاء العالم.",
      "features": [
        "شبكة موردين عالمية",
        "التحقق من الجودة",
        "تسعير تنافسي",
        "إدارة العينات",
        "تدقيق الموردين"
      ]
    },
    "seaFreight": {
      "title": "الشحن البحري",
      "desc": "شحن بحري فعال التكلفة لأحجام البضائع الكبيرة.",
      "features": [
        "خيارات FCL و LCL",
        "تغطية الموانئ العالمية",
        "تتبع في الوقت الفعلي",
        "التأمين على البضائع",
        "خدمات التجميع"
      ]
    },
    "airFreight": {
      "title": "الشحن الجوي",
      "desc": "شحن جوي سريع وموثوق للشحنات الحساسة للوقت.",
      "features": [
        "توصيل سريع",
        "التحكم في درجة الحرارة",
        "البضائع الخطرة",
        "خدمات الطيران العارض",
        "من مطار إلى مطار"
      ]
    },
    "landTransport": {
      "title": "النقل البري",
      "desc": "خدمات لوجستية فعالة عبر الطرق والسكك الحديدية بين القارات.",
      "features": [
        "النقل عبر الحدود",
        "خيارات FTL و LTL",
        "توصيل الميل الأخير",
        "التحكم في درجة الحرارة",
        "تتبع عبر نظام تحديد المواقع (GPS)"
      ]
    },
    "inspection": {
      "title": "خدمات التفتيش",
      "desc": "مراقبة جودة شاملة في كل مرحلة.",
      "features": [
        "تفتيش ما قبل الشحن",
        "فحوصات أثناء الإنتاج",
        "تدقيق المصانع",
        "اختبارات معملية",
        "تقارير مفصلة"
      ]
    },
    "customs": {
      "title": "التخليص الجمركي",
      "desc": "تعامل احترافي مع كافة المستندات والامتثال التنظيمي.",
      "features": [
        "مستندات الاستيراد والتصدير",
        "تصنيف التعرفة الجمركية",
        "تحسين الرسوم",
        "الامتثال التنظيمي",
        "المستودعات الجمركية"
      ]
    },
    "warehousing": {
      "title": "التخزين والخدمات اللوجستية",
      "desc": "تخزين آمن مع إدارة المخzون.",
      "features": [
        "تخزين خاضع للتحكم المناخي",
        "إدارة المخزون",
        "التعبئة والتغليف",
        "الشحن المباشر",
        "خدمات القيمة المضافة"
      ]
    },
    "cta": {
      "title": "هل تحتاج إلى حل مخصص؟",
      "desc": "اتصل بفريقنا لمناقشة متطلباتك المحددة.",
      "button": "احصل على عرض سعر"
    }
  },
  "contact": {
    "badge": "تواصل معنا",
    "title": "اتصل بنا",
    "subtitle": "جاهز لتحسين خدماتك اللوجستية؟ دعنا نناقش كيف يمكننا مساعدة عملك.",
    "form": {
      "title": "أرسل لنا رسالة",
      "name": "اسمك",
      "namePlaceholder": "أدخل اسمك الكامل",
      "email": "البريد الإلكتروني",
      "emailPlaceholder": "أدخل بريدك الإلكتروني",
      "phone": "رقم الهاتف",
      "phonePlaceholder": "أدخل رقم هاتفك",
      "company": "اسم الشركة",
      "companyPlaceholder": "أدخل اسم الشركة",
      "message": "رسالتك",
      "messagePlaceholder": "كيف يمكننا مساعدتك؟",
      "submit": "إرسال الرسالة"
    },
    "info": {
      "title": "معلومات الاتصال",
      "address": {
        "label": "العنوان"
      },
      "phone": {
        "label": "الهاتف"
      },
      "email": {
        "label": "البريد الإلكتروني"
      }
    },
    "hours": {
      "title": "ساعات العمل",
      "weekdays": "الإثنين - الجمعة: 9:00 صباحاً - 6:00 مساءً",
      "saturday": "السبت: 10:00 صباحاً - 2:00 مساءً"
    },
    "success": {
      "title": "تم إرسال الرسالة!",
      "desc": "سنتواصل معك في غضون 24 ساعة."
    },
    "error": {
      "title": "خطأ",
      "invalidEmail": "يرجى إدخال بريد إلكتروني صالح.",
      "invalidPhone": "يرجى إدخال رقم هاتف صالح.",
      "sendFailed": "فشل إرسال الرسالة. يرجى المحاولة مرة أخرى لاحقاً."
    }
  },
  "certificationsPage": {
    "badge": "الثقة والامتثال",
    "title": "شهاداتنا",
    "subtitle": "شهادات معترف بها في الصناعة تثبت التزامنا بالتميز والامتثال للمواصفات الدولية.",
    "iso9001": {
      "desc": "نظام إدارة الجودة",
      "details": "توضح التزامنا بالجودة المتسقة والتحسين المستمر ورضا العملاء."
    },
    "iso14001": {
      "desc": "الإدارة البيئية",
      "details": "tضمن عمليات مسؤولة بيئياً وممارسات مستدامة في جميع عمليات الشحن والتخزين."
    },
    "iso45001": {
      "desc": "الصحة والسلامة المهنية",
      "details": "إعطاء الأولوية لسلامة وصحة ورفاهية فريقنا وشركائنا في جميع الأوقات."
    }
  }
},
  tr: {
  "nav": {
    "home": "Anasayfa",
    "services": "Hizmetler",
    "turkeySourcing": "Türkiye'den Tedarik",
    "blog": "Blog",
    "certifications": "Sertifikalar",
    "about": "Hakkımızda",
    "contact": "İletişim",
    "portal": "Müşteri Portalı",
    "trackOrder": "Sipariş Takibi",
    "getQuote": "Teklif Al",
    "viewAllServices": "Tüm Hizmetleri Görüntüle",
    "catalogs": "Kataloglar",
    "news": "Haberler",
    "more": "Daha Fazla",
    "backToArticles": "Makalelere Dön",
    "postNotFound": "Makale Bulunamadı",
    "postNotFoundDesc": "Aradığınız makale mevcut değil veya veritabanı bağlantısı yok.",
    "returnToBlog": "Blog'a Dön"
  },
  "quoteRequest": {
    "title": "Türkiye Fiyatınızı Hızla Alın.",
    "badge": "Gerçek Zamanlı API",
    "selectService": "Hizmetinizi Seçin",
    "selectServiceDesc": "Bugün tam olarak neyi taşımanıza veya tedarik etmenize yardımcı olabiliriz?",
    "provideContext": "Detayları Paylaşın",
    "provideContextDesc": "Detaylı özellikler en iyi fiyatları yakalamamıza yardımcı olur.",
    "finalContact": "Son İletişim Bilgileri",
    "finalContactDesc": "Ekibimiz size özel teklifi nereye göndermeli?",
    "sourcing": "Ürün Tedariki",
    "sourcingDesc": "Güvenilir Türk üreticileri bulun.",
    "shipping": "Küresel Nakliye",
    "shippingDesc": "Hava, deniz ve kara lojistiği.",
    "inspection": "Kalite Kontrol",
    "inspectionDesc": "Fabrika denetimleri ve incelemeler.",
    "customs": "Gümrükleme",
    "customsDesc": "Sorunsuz sınır geçişi.",
    "consulting": "İş Danışmanlığı",
    "consultingDesc": "Pazara giriş stratejileri.",
    "submit": "Teklif İste",
    "submitting": "Şifreleniyor...",
    "successTitle": "Gönderim Güvence Altında!",
    "successDesc": "Özellikleriniz veritabanımıza kaydedildi. Lojistik uzmanlarımız 24 saat içinde sizinle iletişime geçecektir.",
    "newRequest": "Yeni Teklif İsteği",
    "back": "Geri",
    "continue": "Devam Et",
    "fields": {
      "productDesc": "Ürün Açıklaması",
      "targetPrice": "Hedef Fiyat Aralığı",
      "originCity": "Çıkış Şehri (Türkiye)",
      "destination": "Varış Yeri",
      "weight": "Toplam Ağırlık (kg)",
      "volume": "Toplam Hacim (CBM)",
      "productType": "Ürün Tipi",
      "factoryLocation": "Fabrika Konumu",
      "projectLayout": "Proje Detayları",
      "hsCodes": "HS Kodları",
      "port": "Liman",
      "fullName": "Ad Soyad",
      "email": "E-posta Adresi",
      "company": "Şirket Adı",
      "phone": "Telefon / WhatsApp"
    },
    "subtitle": "Ekibimiz 24 saat içinde size geri dönecektir.",
    "placeholder_sourcing": "Aradığınız ürünleri özellikleri, malzemeler, miktarlar dahil açıklayın...",
    "successToast": "Teklif isteği başarıyla gönderildi!",
    "error": {
      "requiredFields": "Lütfen kritik iletişim bilgilerinizi doldurun.",
      "invalidEmail": "Lütfen geçerli bir e-posta adresi girin.",
      "invalidPhone": "Lütfen geçerli bir telefon numarası girin.",
      "saveFailed": "Kaydedilirken bir hata oluştu. Veritabanınızın mevcut olduğundan emin olun!",
      "networkError": "Teklif gönderilirken ağ hatası oluştu."
    }
  },
  "catalogsPage": {
    "title": "Ürün Katalogları",
    "subtitle": "Onaylı Türk tedarikçilerimizden ve birinci sınıf üreticilerimizden oluşan geniş portföyümüze göz atın.",
    "noCatalogs": "Şu anda katalog bulunmamaktadır.",
    "download": "PDF İndir",
    "viewDetails": "Detayları Görüntüle",
    "badge": "Dijital Kütüphane"
  },
  "newsPage": {
    "title": "Küresel Ticaret Haberleri",
    "subtitle": "Güvenilir uluslararası lojistik ağlarından ve Türk ticaret bakanlıklarından alınan gerçek zamanlı güncellemeler.",
    "noNews": "Haberlerin toplanması için RSS akışı bekleniyor.",
    "badge": "Canlı RSS Akışı",
    "readSource": "Kaynağı Oku"
  },
  "blog": {
    "badge": "Görüşler & Güncellemeler",
    "title": "Ticaret Görüşleri ve Sektör Haberleri",
    "subtitle": "Türk ticareti, tedarik stratejileri ve lojistik trendleri hakkında en son makalelerle güncel kalın.",
    "searchPlaceholder": "Makalelerde ara...",
    "readMore": "Devamını Oku",
    "noResults": "Aramanızla eşleşen makale bulunamadı.",
    "newsletter": {
      "title": "Bültenimize Abone Olun",
      "subtitle": "En son ticaret görüşlerini ve tedarik ipuçlarını gelen kutunuza alın.",
      "placeholder": "E-postanızı girin",
      "button": "Abone Ol"
    }
  },
  "pricingCalculator": {
    "pageTitle": "Fiyat Hesaplayıcı",
    "badge": "Maliyet Tahminleyici",
    "title": "Lojistik",
    "titleHighlight": "Hesaplayıcı",
    "subtitle": "Ağırlık ve hacme göre Türkiye'den nakliye maliyetlerinizi anında hesaplayın.",
    "formTitle": "Maliyetlerinizi Tahmin Edin",
    "weightLabel": "Toplam Ağırlık (kg)",
    "volumeLabel": "Toplam Hacim (CBM)",
    "calculate": "Hesapla",
    "result": "Tahmini Nakliye Maliyeti",
    "disclaimer": "*Bu yaklaşık bir tahmindir. Gümrük vergileri, sigorta veya özel konum harçlarını içermez.",
    "getQuote": "Ayrıntılı Teklif Alın"
  },
  "whatsapp": {
    "chat": "Bizimle Sohbet Edin"
  },
  "pricingPage": {
    "title": "Türk Ticareti için Şeffaf Fiyatlandırma",
    "subtitle": "İşletmenizin büyüklüğüne ve ihtiyaçlarına uygun doğru tedarik ve lojistik planını seçin. Gizli ücret yok.",
    "calculatorBtn": "Fiyatlandırma Hesaplayıcımızı Deneyin",
    "mostPopular": "En Popüler",
    "getStarted": "Başlayın",
    "plans": {
      "basic": {
        "name": "Temel Tedarik",
        "target": "Küçük İşletmeler",
        "desc": "Eşleşme arayan işletmeler için ideal.",
        "features": [
          "3 adede kadar onaylı tedarikçi",
          "Temel geçmiş araştırması",
          "İlk fiyat pazarlığı",
          "Standart destek"
        ]
      },
      "comp": {
        "name": "Kapsamlı Tedarik",
        "target": "Büyüyen İthalatçılar",
        "desc": "Orta hacimli işlemler için uçtan uca tedarik çözümü.",
        "features": [
          "10 adede kadar onaylı tedarikçi",
          "Kapsamlı fabrika denetimleri",
          "Agresif fiyat pazarlığı",
          "Numune konsolidasyonu ve sevkiyatı",
          "Öncelikli 24/7 destek"
        ]
      },
      "ent": {
        "name": "Kurumsal Lojistik",
        "target": "Büyük Ölçekli Operasyonlar",
        "desc": "Kurumsal hacimler için özel tedarik zinciri yönetimi.",
        "features": [
          "Sınırsız tedarikçi bulma",
          "Özel hesap yöneticisi",
          "Tam kalite kontrol ve denetimler",
          "Uçtan uca küresel navlun",
          "Gümrükleme dahil",
          "Stratejik pazar danışmanlığı"
        ]
      }
    }
  },
  "toolsPage": {
    "title": "Ücretsiz Araçlar",
    "subtitle": "Türkiye'den tedarik ve nakliye süreçlerinize yardımcı olacak güçlü araçlar.",
    "useTool": "Aracı Kullan",
    "currency": {
      "title": "Döviz Araçları",
      "desc": "Türk Lirası ve diğer önemli para birimleri için canlı döviz kurlarını takip edin."
    },
    "tracking": {
      "title": "Kargo Takibi",
      "desc": "Türkiye'den son varış noktanıza kadar kargolarınızı gerçek zamanlı olarak takip edin."
    },
    "pricing": {
      "title": "Fiyat Hesaplayıcı",
      "desc": "Türkiye'den ürün tedarikinin tahmini maliyetlerini hesaplayın."
    },
    "cbm": {
      "title": "CBM Hesaplayıcı",
      "desc": "Nakliye maliyetlerini tahmin etmek için kargonuzun hacmini hesaplayın."
    }
  },
  "teamPage": {
    "title": "Ekibimizle Tanışın",
    "subtitle": "Zoony Group'un küresel ticaret ve lojistik operasyonlarının arkasındaki uzmanlar.",
    "badge": "Uzmanlarımız",
    "roles": {
      "ceo": "CEO & Kurucu",
      "logistics": "Lojistik Başkanı",
      "sourcing": "Tedarik Direktörü",
      "customs": "Gümrük Uzmanı",
      "quality": "Kalite Kontrol Direktörü",
      "relations": "Müşteri İlişkileri Müdürü"
    },
    "bios": {
      "ceo": "Uluslararası ticaret ve Türk üretim sektörlerinde 20 yılı aşkın deneyim.",
      "logistics": "Tedarik zinciri optimizasyonu ve çok modlu navlun ağları yönetimi uzmanı.",
      "sourcing": "Türkiye genelinde tedarikçi doğrulama ve fabrika denetimlerinde uzmanlaşmıştır.",
      "quality": "Tüm ihracatların en yüksek uluslararası ISO standartlarını karşılamasını sağlar.",
      "customs": "Sorunsuz ticaret için karmaşık ithalat/ihracat düzenlemelerinde rehberlik.",
      "relations": "Uluslararası ortaklarımıza 24/7 destek sağlamaya adanmıştır."
    }
  },
  "faqPage": {
    "title": "Sıkça Sorulan Sorular",
    "subtitle": "Türkiye tedariki ve küresel lojistik hakkında bilmeniz gereken her şey.",
    "badge": "Bilgi Bankası"
  },
  "hero": {
    "badge": "Türk Ticaret Mükemmelliğine Açılan Kapınız",
    "title": "Premium Tedarik &",
    "titleHighlight": "Türkiye'den Küresel Lojistik",
    "subtitle": "Sizi doğrudan Türkiye'nin en iyi üreticileriyle buluşturuyoruz. Ürün tedariğinden dünya çapında teslimata kadar Zoony Group uluslararası ticarette stratejik ortağınızdır.",
    "getStarted": "Başlayın",
    "exploreServices": "Hizmetleri Keşfedin"
  },
  "stats": {
    "yearsExperience": "Yıllık Deneyim",
    "countriesServed": "Hizmet Verilen Ülke",
    "shipmentsDelivered": "Teslim Edilen Gönderi",
    "clientSatisfaction": "Müşteri Memnuniyeti"
  },
  "turkey": {
    "sectionTitle": "Neden Türkiye'den Tedarik?",
    "sectionSubtitle": "Stratejik Konum & Premium Kalite",
    "description": "Türkiye'nin Avrupa ve Asya'yı birleştiren benzersiz konumu, dünya standartlarında üretim kapasiteleriyle birleşince ideal tedarik destinasyonunuz oluyor.",
    "stats": {
      "title": "Türkiye Ticaret İstatistikleri",
      "exportVolume": "İhracat Hacmi",
      "manufacturingRank": "Üretim Merkezi Sırası",
      "textileRank": "Tekstil Üretimi",
      "tradePartners": "Ticaret Ortakları",
      "europe": "Avrupa",
      "world": "Dünya"
    },
    "location": {
      "title": "Stratejik Konum",
      "desc": "1.5 milyar tüketiciye erişim sağlayan Avrupa ve Asya arasında kapı"
    },
    "manufacturing": {
      "title": "Premium Üretim",
      "desc": "Tekstil, mermer, mobilya ve makinelerde dünya çapında kalite"
    },
    "trade": {
      "title": "Ticaret Anlaşmaları",
      "desc": "AB gümrük birliği dahil 70+ ülkeye serbest ticaret erişimi"
    },
    "cost": {
      "title": "Rekabetçi Maliyetler",
      "desc": "Hızlı teslimat süreleri ile rekabetçi fiyatlarda yüksek kaliteli ürünler"
    }
  },
  "expertise": {
    "sectionTitle": "Türkiye Tedarik Uzmanlığı",
    "sectionSubtitle": "Uzmanlaştığımız Ürün Kategorileri",
    "categories": {
      "textiles": {
        "title": "Tekstil & Giyim",
        "desc": "Premium Türk pamuğu ve moda",
        "products": [
          "Pamuklu Kumaşlar",
          "Hazır Giyim",
          "Ev Tekstili",
          "Endüstriyel Tekstiller"
        ]
      },
      "marble": {
        "title": "Mermer & Doğal Taş",
        "desc": "Dünyaca ünlü Türk traverten ve mermeri",
        "products": [
          "Traverten",
          "Mermer Plakalar",
          "Oniks",
          "Kalker"
        ]
      },
      "furniture": {
        "title": "Mobilya & Ev Dekorasyonu",
        "desc": "Kaliteli işçilik ve tasarım",
        "products": [
          "Ev Mobilyası",
          "Ofis Mobilyası",
          "Otel Mobilyası",
          "Bahçe Mobilyası"
        ]
      },
      "machinery": {
        "title": "Endüstriyel Makine",
        "desc": "İleri üretim ekipmanları",
        "products": [
          "Gıda İşleme",
          "Tekstil Makineleri",
          "Paketleme",
          "İnşaat Ekipmanları"
        ]
      },
      "food": {
        "title": "Gıda & Tarım",
        "desc": "Taze ürünler ve işlenmiş gıdalar",
        "products": [
          "Kuru Meyveler",
          "Kuruyemişler",
          "Zeytinyağı",
          "Süt Ürünleri"
        ]
      },
      "automotive": {
        "title": "Otomotiv Parçaları",
        "desc": "OEM ve yedek parça bileşenleri",
        "products": [
          "OEM Parçalar",
          "Yedek Parça",
          "Aksesuarlar",
          "Ticari Araç Parçaları"
        ]
      }
    }
  },
  "services": {
    "sectionLabel": "Sunduklarımız",
    "sectionTitle": "Kapsamlı Lojistik Çözümler",
    "sectionSubtitle": "Tedariğinden teslimata kadar tedarik zincirinizin her adımını uzmanlık ve hassasiyetle yönetiyoruz.",
    "learnMore": "Daha Fazla Bilgi",
    "productSourcing": {
      "title": "Ürün Tedariki",
      "description": "Uzman tedarik ağımız aracılığıyla güvenilir Türk üreticilerinden premium ürünlere erişin.",
      "features": [
        "Türk tedarikçi ağı",
        "Kalite doğrulaması",
        "Rekabetçi fiyatlandırma"
      ]
    },
    "internationalShipping": {
      "title": "Uluslararası Nakliye",
      "description": "Gerçek zamanlı takip ile hava, deniz ve kara yollarında sorunsuz navlun çözümleri.",
      "features": [
        "Çoklu taşımacılık",
        "Kapıdan kapıya teslimat",
        "Sigorta kapsamı"
      ]
    },
    "inspectionServices": {
      "title": "Denetim Hizmetleri",
      "description": "Ürünlerinizin en yüksek standartları karşılamasını sağlayan kapsamlı kalite kontrol.",
      "features": [
        "Sevkiyat öncesi denetim",
        "Fabrika denetimleri",
        "Detaylı raporlar"
      ]
    },
    "customsClearance": {
      "title": "Gümrük İşlemleri",
      "description": "Sorunsuz ithalat için tüm belgelerin ve yasal gerekliliklerin uzmanlıkla yönetilmesi.",
      "features": [
        "Belge desteği",
        "Tarife optimizasyonu",
        "Uyum uzmanlığı"
      ]
    },
    "form": {
      "label": "Başlayın",
      "title": "Tedarik Teklifi İsteyin",
      "subtitle": "Aradığınız şeyi bize söyleyin ve ekibimiz sizin için en iyi Türk tedarikçilerini bulacak.",
      "name": "Tam Ad",
      "email": "E-posta",
      "company": "Şirket Adı",
      "phone": "Telefon Numarası",
      "category": "Ürün Kategorisi",
      "selectCategory": "Kategori seçin",
      "quantity": "Tahmini Miktar",
      "quantityPlaceholder": "Örn: 1000 adet, 5 konteyner",
      "message": "Ürün Gereksinimleri",
      "messagePlaceholder": "Aradığınız ürünleri, spesifikasyonları, hedef fiyatı vb. açıklayın.",
      "submit": "Teklif İsteği Gönder",
      "success": "Teklif isteğiniz gönderildi!",
      "successDesc": "Tedarik ekibimiz 24 saat içinde sizinle iletişime geçecek."
    },
    "contact": {
      "location": "Ana Ofis",
      "phone": "Telefon",
      "email": "E-posta"
    }
  },
  "portal": {
    "welcome": "Tekrar Hoş Geldiniz!",
    "welcomeDesc": "Siparişlerinizi yönetin, gönderileri takip edin ve hesabınızı güncelleyin.",
    "logout": "Çıkış Yap",
    "loginSuccess": "Giriş başarılı",
    "loginSuccessDesc": "Müşteri portalına hoş geldiniz.",
    "logoutSuccess": "Çıkış yapıldı",
    "logoutSuccessDesc": "Başarıyla çıkış yaptınız.",
    "login": {
      "title": "Müşteri Portalı Girişi",
      "subtitle": "Siparişlerinize, gönderilerinize ve hesap bilgilerinize erişin.",
      "email": "E-posta",
      "emailPlaceholder": "E-postanızı girin",
      "password": "Şifre",
      "passwordPlaceholder": "Şifrenizi girin",
      "button": "Giriş Yap",
      "noAccount": "Hesabınız yok mu?",
      "contactUs": "Bize Ulaşın",
      "demoNote": "Demo modu: Portala erişmek için herhangi bir e-posta ve şifre girin."
    },
    "stats": {
      "totalOrders": "Toplam Sipariş",
      "inTransit": "Yolda",
      "delivered": "Teslim Edildi",
      "processing": "İşleniyor"
    },
    "tabs": {
      "orders": "Siparişler",
      "shipments": "Gönderiler",
      "account": "Hesap"
    },
    "status": {
      "processing": "İşleniyor",
      "shipped": "Gönderildi",
      "customs": "Gümrükte",
      "delivered": "Teslim Edildi",
      "in_transit": "Yolda",
      "out_for_delivery": "Teslimat İçin Çıktı"
    },
    "orders": {
      "title": "Siparişleriniz",
      "subtitle": "Tüm siparişlerinizi görüntüleyin ve yönetin.",
      "viewDetails": "Görüntüle",
      "invoice": "Fatura"
    },
    "shipments": {
      "title": "Gönderi Takibi",
      "subtitle": "Gönderilerinizi gerçek zamanlı takip edin.",
      "origin": "Çıkış",
      "destination": "Varış",
      "currentLocation": "Mevcut Konum",
      "carrier": "Taşıyıcı",
      "eta": "Tahmini Teslimat"
    },
    "account": {
      "title": "Hesap Ayarları",
      "subtitle": "Kişisel ve şirket bilgilerinizi güncelleyin.",
      "fullName": "Tam Ad",
      "email": "E-posta",
      "company": "Şirket Adı",
      "phone": "Telefon Numarası",
      "save": "Değişiklikleri Kaydet"
    },
    "mode": {
      "demo": "Demo Modu (Simüle Veritabanı)",
      "live": "Canlı Bağlantı (Supabase Bağlı)"
    }
  },
  "servicePages": {
    "sourcing": {
      "badge": "Ürün Tedariki",
      "title": "Premium Ürünleri",
      "titleHighlight": "Türkiye'den Tedarik Edin",
      "subtitle": "Doğrulanmış Türk üreticileriyle bağlantı kurun. Tedarikçi doğrulaması, fiyat müzakeresi ve numune yönetimini biz hallederiz - rekabetçi fiyatlarla yüksek kaliteli ürünler sunuyoruz.",
      "getStarted": "Başlayın",
      "browseCategories": "Kategorilere Göz At",
      "stats": {
        "suppliers": "Doğrulanmış Tedarikçi",
        "categories": "Ürün Kategorisi",
        "successRate": "Başarı Oranı",
        "responseTime": "Yanıt Süresi"
      },
      "features": {
        "title": "Neden Tedarikimizi Seçmelisiniz",
        "manufacturers": {
          "title": "Doğrulanmış Üreticiler",
          "desc": "Tüm sektörlerde 500'den fazla doğrulanmış Türk üreticisine erişim"
        },
        "research": {
          "title": "Ürün Araştırması",
          "desc": "Derinlemesine pazar araştırması ve ürün spesifikasyonu eşleştirmesi"
        },
        "verification": {
          "title": "Tedarikçi Doğrulaması",
          "desc": "Kapsamlı geçmiş kontrolleri ve fabrika denetimleri"
        },
        "negotiation": {
          "title": "Müzakere Desteği",
          "desc": "En iyi fiyatlar ve şartlar için uzman müzakeresi"
        },
        "samples": {
          "title": "Numune Yönetimi",
          "desc": "Verimli numune tedariki ve kalite değerlendirmesi"
        },
        "multiCategory": {
          "title": "Çoklu Kategori Uzmanlığı",
          "desc": "Tekstil, mermer, makine, gıda ürünleri ve daha fazlası"
        }
      },
      "process": {
        "title": "Tedarik Sürecimiz",
        "step1": {
          "title": "Gereksinim Analizi",
          "desc": "Ürün spesifikasyonlarınızı, kalite standartlarınızı ve bütçe gereksinimlerinizi analiz ediyoruz"
        },
        "step2": {
          "title": "Tedarikçi Eşleştirme",
          "desc": "Ekibimiz en iyi eşleşen Türk üreticilerini belirler ve kısa listeye alır"
        },
        "step3": {
          "title": "Doğrulama & Denetim",
          "desc": "Kapsamlı fabrika denetimleri ve tedarikçi doğrulaması yapıyoruz"
        },
        "step4": {
          "title": "Numune & Fiyatlandırma",
          "desc": "Numune tedarikini yönetir ve rekabetçi fiyatlandırma için müzakere ederiz"
        },
        "step5": {
          "title": "Sipariş Verme",
          "desc": "Tam şeffaflık ve destekle sorunsuz sipariş verme"
        }
      }
    },
    "inspection": {
      "badge": "Kalite Denetimi",
      "title": "Kapsamlı Kalite",
      "titleHighlight": "Denetim Hizmetleri",
      "subtitle": "Yatırımlarınızı kapsamlı kalite kontrolüyle koruyun. Sertifikalı denetçilerimiz her gönderinin tam spesifikasyonlarınızı karşılamasını sağlar.",
      "getStarted": "Denetim Planlayın",
      "learnMore": "Daha Fazla Bilgi",
      "stats": {
        "inspections": "Tamamlanan Denetim",
        "factories": "Denetlenen Fabrika",
        "accuracy": "Doğruluk Oranı",
        "turnaround": "Rapor Süresi"
      },
      "types": {
        "title": "Denetim Türleri",
        "preProduction": {
          "title": "Üretim Öncesi",
          "desc": "Malzemeleri, bileşenleri ve üretim hazırlığını doğrulayın"
        },
        "during": {
          "title": "Üretim Sırası",
          "desc": "Üretim süreci boyunca kaliteyi izleyin"
        },
        "preShipment": {
          "title": "Sevkiyat Öncesi",
          "desc": "Mallar fabrikadan ayrılmadan son denetim"
        },
        "container": {
          "title": "Konteyner Yükleme",
          "desc": "Uygun yükleme ve paketleme denetimi"
        },
        "factory": {
          "title": "Fabrika Denetimi",
          "desc": "Tedarikçi kapasitelerinin kapsamlı değerlendirmesi"
        },
        "lab": {
          "title": "Laboratuvar Testi",
          "desc": "Uyumluluk için malzeme ve ürün testi"
        }
      },
      "benefits": {
        "title": "Neden Bizimle Denetim Yaptırmalısınız",
        "certified": {
          "title": "Sertifikalı Denetçiler",
          "desc": "Sektör sertifikalarına sahip deneyimli profesyoneller"
        },
        "detailed": {
          "title": "Detaylı Raporlar",
          "desc": "Ölçümler ve analizlerle fotoğraf zengin raporlar"
        },
        "fast": {
          "title": "Hızlı Sonuç",
          "desc": "24-48 saat içinde rapor teslimi"
        },
        "global": {
          "title": "Küresel Kapsam",
          "desc": "Türkiye ve ötesinde denetim hizmetleri"
        }
      }
    },
    "shipping": {
      "badge": "Uluslararası Nakliye",
      "title": "Küresel Navlun",
      "titleHighlight": "Çözümleri",
      "subtitle": "Türkiye'den dünyanın her yerine sorunsuz nakliye. Gerçek zamanlı takip ve rekabetçi fiyatlarla deniz, hava ve kara taşımacılığı.",
      "getQuote": "Teklif Al",
      "trackShipment": "Gönderi Takibi",
      "stats": {
        "shipments": "Yıllık Gönderi",
        "countries": "Hizmet Verilen Ülke",
        "onTime": "Zamanında Teslimat",
        "partners": "Taşıyıcı Ortakları"
      },
      "modes": {
        "title": "Nakliye Seçenekleri",
        "sea": {
          "title": "Deniz Taşımacılığı",
          "desc": "Büyük hacimler için maliyet etkin okyanus nakliyesi. FCL ve LCL seçenekleri mevcut."
        },
        "air": {
          "title": "Hava Taşımacılığı",
          "desc": "Zamana duyarlı kargolar için ekspres teslimat. Kapıdan kapıya hizmet."
        },
        "land": {
          "title": "Kara Taşımacılığı",
          "desc": "Avrupa ve Orta Doğu genelinde verimli karayolu ve demiryolu lojistiği."
        },
        "multimodal": {
          "title": "Çoklu Taşımacılık",
          "desc": "Optimal maliyet ve zaman verimliliği için kombine taşıma çözümleri."
        }
      },
      "features": {
        "title": "Neden Bizimle Nakliye Yapmalısınız",
        "tracking": {
          "title": "Gerçek Zamanlı Takip",
          "desc": "Kargonuzun konumunu ve durumunu 7/24 görüntüleme"
        },
        "insurance": {
          "title": "Kargo Sigortası",
          "desc": "Huzurunuz için kapsamlı kapsam"
        },
        "customs": {
          "title": "Gümrük Desteği",
          "desc": "Belgelerin ve gümrüklemenin uzman yönetimi"
        },
        "rates": {
          "title": "Rekabetçi Fiyatlar",
          "desc": "Taşıyıcı ortaklıklarımız aracılığıyla en iyi fiyatlar"
        }
      }
    },
    "customs": {
      "badge": "Gümrük İşlemleri",
      "title": "Uzman Gümrük",
      "titleHighlight": "İşlemleri Hizmetleri",
      "subtitle": "Karmaşık ithalat/ihracat düzenlemelerinde güvenle yol alın. Gümrük uzmanlarımız sorunsuz, uyumlu ve verimli gümrükleme sağlar.",
      "getStarted": "Başlayın",
      "contactUs": "Bize Ulaşın",
      "stats": {
        "clearances": "Yıllık İşlem",
        "countries": "Kapsanan Ülke",
        "compliance": "Uyumluluk Oranı",
        "savings": "Vergi Tasarrufu"
      },
      "services": {
        "title": "Hizmetlerimiz",
        "documentation": {
          "title": "Belgelendirme",
          "desc": "Tüm ithalat/ihracat belgelerinin eksiksiz hazırlanması"
        },
        "classification": {
          "title": "Tarife Sınıflandırması",
          "desc": "Optimal vergiler için doğru HS kodu sınıflandırması"
        },
        "valuation": {
          "title": "Gümrük Değerlemesi",
          "desc": "Uyumluluğu sağlamak ve maliyetleri minimize etmek için uygun değerleme"
        },
        "compliance": {
          "title": "Mevzuat Uyumluluğu",
          "desc": "Ticaret düzenlemeleri ve gereksinimlerinde yol gösterme"
        },
        "bonded": {
          "title": "Antrepo Depolama",
          "desc": "Ertelenmiş vergi ödemesi ile güvenli depolama"
        },
        "consulting": {
          "title": "Ticaret Danışmanlığı",
          "desc": "Ticaret anlaşmaları ve optimizasyon hakkında stratejik tavsiye"
        }
      },
      "benefits": {
        "title": "Neden Bizi Seçmelisiniz",
        "expertise": {
          "title": "Uzman Ekip",
          "desc": "Yıllarca deneyime sahip lisanslı gümrük müşavirleri"
        },
        "speed": {
          "title": "Hızlı İşlem",
          "desc": "Gecikmeleri en aza indirmek için hızlandırılmış işlem"
        },
        "savings": {
          "title": "Maliyet Optimizasyonu",
          "desc": "Uygun sınıflandırma ile vergi tasarruflarını maksimize edin"
        },
        "support": {
          "title": "7/24 Destek",
          "desc": "Acil gümrüklemeler için günün her saati yardım"
        }
      }
    },
    "consulting": {
      "badge": "İş Danışmanlığı",
      "title": "Türkiye'den",
      "titleHighlight": "Stratejik Rehberlik",
      "subtitle": "Türk pazarının karmaşıklıklarında güvenle yol alın. Danışmanlık ekibimiz, iş başarınızı sağlamak için eyleme dönüştürülebilir içgörüler ve özel stratejiler sunar.",
      "contact": "Danışmanlarla İletişime Geçin",
      "features": {
        "title": "Yaklaşımımız",
        "marketResearch": {
          "title": "Pazar Araştırması",
          "desc": "Fırsatları ve riskleri belirlemek için Türk pazarının derinlemesine analizi."
        },
        "growthStrategy": {
          "title": "Büyüme Stratejisi",
          "desc": "Türkiye'ye başarılı pazar girişi için özelleştirilmiş iş stratejileri."
        },
        "feasibility": {
          "title": "Fizibilite Çalışmaları",
          "desc": "Yatırımlarınız ve tedarik operasyonlarınız için kapsamlı çalışmalar."
        },
        "legal": {
          "title": "Hukuk ve Uyumluluk",
          "desc": "Yerel düzenlemeler, şirket kurulumu ve vergilendirme konusunda rehberlik."
        },
        "matching": {
          "title": "İş Eşleştirme",
          "desc": "Sizi güvenilir yerel ortaklar ve distribütörlerle buluşturuyoruz."
        }
      }
    },
    "qualityControl": {
      "badge": "Kalite Güvencesi",
      "title": "Türkiye'den",
      "titleHighlight": "Sıkı Kalite Kontrol",
      "subtitle": "Sertifikalı kalite müfettifflerimizle marka itibarınızı koruyun. Türkiye'de üretilen ürünlerinizin uluslararası kalite standartlarına tam olarak uymasını sağlıyoruz.",
      "book": "Denetim Randevusu Al",
      "features": {
        "title": "Hizmetlerimiz",
        "preProduction": {
          "title": "Üretim Öncesi Denetim",
          "desc": "Türkiye'de üretim başlamadan önce malzeme ve bileşenlerin doğrulanması."
        },
        "during": {
          "title": "Üretim Sırası Kontrolü",
          "desc": "Herhangi bir sapmayı erkenden yakalamak için üretim sürecinin izlenmesi."
        },
        "preShipment": {
          "title": "Sevkiyat Öncesi Denetim",
          "desc": "Ürünlerinizin gerekli standartları karşıladığını garanti etmek için sıkı son kontroller."
        },
        "loading": {
          "title": "Konteyner Yükleme Gözetimi",
          "desc": "Nakliye konteynerlerine uygun elleçleme ve güvenli yükleme sağlanması."
        },
        "factory": {
          "title": "Fabrika Denetimleri",
          "desc": "Tedarikçinin üretim yeteneklerinin kapsamlı değerlendirmesi."
        }
      }
    }
  },
  "about": {
    "badge": "Hakkımızda",
    "title": "Zoony Group Hikayesi",
    "subtitle": "Güvenilir lojistik çözümleriyle işletmeleri küresel pazarlara bağlayan 15 yılı aşkın deneyim.",
    "mission": {
      "title": "Misyonumuz",
      "desc": "Büyümeyi ve başarıyı teşvik eden sorunsuz, güvenilir ve yenilikçi lojistik çözümleri sunarak dünya çapındaki işletmeleri güçlendirmek."
    },
    "vision": {
      "title": "Vizyonumuz",
      "desc": "Mükemmellik, inovasyon ve müşteri başarısına olan sarsılmaz bağlılığıyla tanınan, en güvenilir küresel lojistik ortağı olmak."
    },
    "values": {
      "excellence": {
        "title": "Mükemmellik",
        "desc": "Her operasyonda en yüksek standartları hedeflemek."
      },
      "integrity": {
        "title": "Dürüstlük",
        "desc": "Şeffaflık ve etik uygulamalarla güven inşa etmek."
      },
      "innovation": {
        "title": "İnovasyon",
        "desc": "Daha akıllı çözümler sunmak için teknolojiyi benimsemek."
      },
      "globalReach": {
        "title": "Küresel Erişim",
        "desc": "İşletmeleri kıtalar arasında sorunsuz bir şekilde bağlamak."
      }
    },
    "stats": {
      "countries": "Ülke",
      "teamMembers": "Ekip Üyeleri",
      "shipments": "Gönderiler"
    }
  },
  "servicesPage": {
    "badge": "Hizmetlerimiz",
    "title": "Uçtan Uca Lojistik Çözümleri",
    "subtitle": "Tedarikten nihai teslimata kadar, iş ihtiyaçlarınıza özel kapsamlı hizmetler sunuyoruz.",
    "productSourcing": {
      "title": "Ürün Tedariki",
      "desc": "Dünya genelindeki güvenilir üreticilerden premium ürünlere erişim.",
      "features": [
        "Global tedarikçi ağı",
        "Kalite doğrulaması",
        "Rekabetçi fiyatlandırma",
        "Numune yönetimi",
        "Tedarikçi denetimleri"
      ]
    },
    "seaFreight": {
      "title": "Deniz Taşımacılığı",
      "desc": "Büyük kargo hacimleri için maliyet etkin okyanus nakliyesi.",
      "features": [
        "FCL ve LCL seçenekleri",
        "Küresel liman kapsamı",
        "Gerçek zamanlı takip",
        "Kargo sigortası",
        "Konsolidasyon hizmetleri"
      ]
    },
    "airFreight": {
      "title": "Hava Taşımacılığı",
      "desc": "Zamana duyarlı gönderiler için hızlı ve güvenilir hava kargosu.",
      "features": [
        "Ekspres teslimat",
        "Sıcaklık kontrolü",
        "Tehlikeli maddeler",
        "Charter hizmetleri",
        "Havalimanından havalimanına"
      ]
    },
    "landTransport": {
      "title": "Kara Taşımacılığı",
      "desc": "Kıtalar arasında verimli karayolu ve demiryolu lojistiği.",
      "features": [
        "Sınır ötesi taşımacılık",
        "FTL ve LTL seçenekleri",
        "Son mil teslimatı",
        "Sıcaklık kontrolü",
        "GPS takibi"
      ]
    },
    "inspection": {
      "title": "Denetim Hizmetleri",
      "desc": "Her aşamada kapsamlı kalite kontrolü.",
      "features": [
        "Sevkiyat öncesi denetim",
        "Üretim sırası kontrolleri",
        "Fabrika denetimleri",
        "Laboratuvar testleri",
        "Detaylı raporlar"
      ]
    },
    "customs": {
      "title": "Gümrükleme",
      "desc": "Belgelerin ve mevzuat uyumluluğunun uzman yönetiminde yapılması.",
      "features": [
        "İthalat/ihracat belgeleri",
        "Tarife sınıflandırması",
        "Vergi optimizasyonu",
        "Mevzuat uyumluluğu",
        "Antrepo depolama"
      ]
    },
    "warehousing": {
      "title": "Depolama",
      "desc": "Envanter yönetimi ile güvenli depolama.",
      "features": [
        "İklim kontrollü depolama",
        "Envanter yönetimi",
        "Toplama ve paketleme",
        "Çapraz yükleme",
        "Katma değerli hizmetler"
      ]
    },
    "cta": {
      "title": "Özel Bir Çözüme mi İhtiyacınız Var?",
      "desc": "Özel gereksinimlerinizi görüşmek için ekibimizle iletişime geçin.",
      "button": "Teklif Alın"
    }
  },
  "contact": {
    "badge": "İletişime Geçin",
    "title": "İletişim",
    "subtitle": "Lojistiğinizi optimize etmeye hazır mısınız? İşletmenize nasıl yardımcı olabileceğimizi tartışalım.",
    "form": {
      "title": "Bize Mesaj Gönderin",
      "name": "Adınız",
      "namePlaceholder": "Adınızı girin",
      "email": "E-posta Adresi",
      "emailPlaceholder": "E-postanızı girin",
      "phone": "Telefon Numarası",
      "phonePlaceholder": "Telefonunuzu girin",
      "company": "Şirket Adı",
      "companyPlaceholder": "Şirket adını girin",
      "message": "Mesajınız",
      "messagePlaceholder": "Size nasıl yardımcı olabiliriz?",
      "submit": "Mesaj Gönder"
    },
    "info": {
      "title": "İletişim Bilgileri",
      "address": {
        "label": "Adres"
      },
      "phone": {
        "label": "Telefon"
      },
      "email": {
        "label": "E-posta"
      }
    },
    "hours": {
      "title": "Çalışma Saatleri",
      "weekdays": "Pazartesi - Cuma: 09:00 - 18:00",
      "saturday": "Cumartesi: 10:00 - 14:00"
    },
    "success": {
      "title": "Mesaj Gönderildi!",
      "desc": "24 saat içinde size geri döneceğiz."
    },
    "error": {
      "title": "Hata",
      "invalidEmail": "Lütfen geçerli bir e-posta adresi girin.",
      "invalidPhone": "Lütfen geçerli bir telefon numarası girin.",
      "sendFailed": "Mesaj gönderilemedi. Lütfen daha sonra tekrar deneyin."
    }
  },
  "certificationsPage": {
    "badge": "Güven & Uyum",
    "title": "Sertifikalarımız",
    "subtitle": "Mükemmelliğe olan bağlılığımızı gösteren sektörce tanınan sertifikalar.",
    "iso9001": {
      "desc": "Kalite Yönetim Sistemi",
      "details": "Tutarlı kalite ve sürekli iyileştirmeye olan bağlılığımızı gösterir."
    },
    "iso14001": {
      "desc": "Çevre Yönetimi",
      "details": "Çevreye duyarlı operasyonlar ve sürdürülebilir uygulamalar sağlar."
    },
    "iso45001": {
      "desc": "İş Sağlığı ve Güvenliği",
      "details": "Ekibimizin ve ortaklarımızın güvenliğini ve refahını ön planda tutar."
    }
  },
  "servicesHome": {
    "sectionLabel": "Sunduklarımız",
    "sectionTitle": "Kapsamlı Lojistik Çözümler",
    "sectionSubtitle": "Tedariğinden teslimata kadar tedarik zincirinizin her adımını uzmanlık ve hassasiyetle yönetiyoruz.",
    "learnMore": "Daha Fazla Bilgi",
    "productSourcing": {
      "title": "Ürün Tedariki",
      "description": "Uzman tedarik ağımız aracılığıyla güvenilir Türk üreticilerinden premium ürünlere erişin.",
      "features": [
        "Türk tedarikçi ağı",
        "Kalite doğrulaması",
        "Rekabetçi fiyatlandırma"
      ]
    },
    "internationalShipping": {
      "title": "Uluslararası Nakliye",
      "description": "Gerçek zamanlı takip ile hava, deniz ve kara yollarında sorunsuz navlun çözümleri.",
      "features": [
        "Çoklu taşımacılık",
        "Kapıdan kapıya teslimat",
        "Sigorta kapsamı"
      ]
    },
    "inspectionServices": {
      "title": "Denetim Hizmetleri",
      "description": "Ürünlerinizin en yüksek standartları karşılamasını sağlayan kapsamlı kalite kontrol.",
      "features": [
        "Sevkiyat öncesi denetim",
        "Fabrika denetimleri",
        "Detaylı raporlar"
      ]
    },
    "customsClearance": {
      "title": "Gümrük İşlemleri",
      "description": "Sorunsuz ithalat için tüm belgelerin ve yasal gerekliliklerin uzmanlıkla yönetilmesi.",
      "features": [
        "Belge desteği",
        "Tarife optimizasyonu",
        "Uyum uzmanlığı"
      ]
    }
  },
  "whyUs": {
    "sectionLabel": "Neden Zoony Group",
    "sectionTitle": "Güven Üzerine Kurulu, Mükemmellikle Yönetilen",
    "sectionSubtitle": "15 yılı aşkın süredir Türkiye'den uluslararası ticaretin karmaşıklıklarında işletmelere rehberlik ediyoruz. Kaliteye ve müşteri memnuniyetine olan bağlılığımız bizi farklı kılar.",
    "qualityCommitment": {
      "title": "Kalite Taahhüdü",
      "desc": "Her sevkiyatta en yüksek standartları garanti eden ISO 9001:2015 sertifikalı operasyonlar."
    },
    "clientRelationships": {
      "title": "Müşteri İlişkileri",
      "desc": "Şeffaf iletişim ve özel destek ile kalıcı ortaklıklar kuruyoruz."
    },
    "innovation": {
      "title": "İnovasyon",
      "desc": "Verimli takip ve lojistik optimizasyonu için en son teknolojiyi kullanıyoruz."
    },
    "globalReach": {
      "title": "Küresel Erişim",
      "desc": "Sorunsuz uluslararası operasyonlar için kıtaları kapsayan geniş bir ağ."
    }
  },
  "certifications": {
    "title": "Sertifikalarımız",
    "viewAll": "Tüm Sertifikaları Görüntüle",
    "quality": "Kalite Yönetimi",
    "environmental": "Çevre Yönetimi",
    "safety": "İş Sağlığı ve Güvenliği"
  },
  "brands": {
    "sectionLabel": "Ekosistemimiz",
    "sectionTitle": "Zoony Group Markaları",
    "sectionSubtitle": "Her ihtiyacınıza hizmet etmek için birlikte çalışan çeşitli uzmanlaşmış şirketler portföyü."
  },
  "faq": {
    "sectionLabel": "SSS",
    "sectionTitle": "Sıkça Sorulan Sorular",
    "questions": {
      "shipping": {
        "q": "Hangi nakliye yöntemlerini sunuyorsunuz?",
        "a": "Hava taşımacılığı, deniz taşımacılığı, kara taşımacılığı ve çok modlu kombinasyonlar dahil olmak üzere kapsamlı nakliye çözümleri sunuyoruz. Ekibimiz, özel gereksinimlerinize bağlı olarak en uygun maliyetli ve zaman açısından en verimli seçeneği önerecektir."
      },
      "tracking": {
        "q": "Gönderimi nasıl takip edebilirim?",
        "a": "Çevrimiçi kargo takip sistemimizi kullanarak gönderinizi gerçek zamanlı olarak takip edebilirsiniz. Web sitemizdeki takip numarasını girmeniz veya güncellemeler için müşteri hizmetleri ekibimizle iletişime geçmeniz yeterlidir."
      },
      "customs": {
        "q": "Gümrükleme hizmetleriniz nelerdir?",
        "a": "Belge hazırlama, tarife sınıflandırması, vergi hesaplama ve mevzuat uyumluluğu dahil gümrüklemenin tüm yönlerini yönetiyoruz. Uzmanlarımız tüm limanlarda sorunsuz ve hızlı gümrükleme sağlar."
      },
      "insurance": {
        "q": "Gönderiler için sigorta sağlıyor musunuz?",
        "a": "Evet, transit geçiş sırasında mallarınızı korumak için kapsamlı kargo sigortası seçenekleri sunuyoruz. Teminat, gönderinizin değerine ve niteliğine göre özelleştirilebilir."
      },
      "inspection": {
        "q": "Hangi kalite kontrol denetim hizmetlerini sunuyorsunuz?",
        "a": "Denetim hizmetlerimiz arasında sevkiyat öncesi denetim, üretim sırası denetimi, konteyner yükleme gözetimi ve fabrika denetimleri yer almaktadır. Fotoğraflar ve ölçümler içeren ayrıntılı raporlar sunuyoruz."
      }
    }
  },
  "cta": {
    "title": "Türkiye'den Tedarik Etmeye Hazır Mısınız?",
    "subtitle": "Türkiye'den ürün tedariki ve uluslararası nakliye ihtiyaçları için Zoony Group'a güvenen yüzlerce işletmeye katılın.",
    "getQuote": "Ücretsiz Teklif Alın",
    "callUs": "Bizi Hemen Arayın"
  },
  "tracking": {
    "title": "Gönderinizi Takip Edin",
    "subtitle": "Gönderi durumunuz hakkında gerçek zamanlı güncellemeler almak için takip numaranızı girin.",
    "placeholder": "Takip numarasını girin",
    "button": "Kargoyu Takip Et",
    "steps": {
      "ordered": "Sipariş Verildi",
      "processing": "İşleniyor",
      "shipped": "Gönderildi",
      "customs": "Gümrükte",
      "delivered": "Teslim Edildi"
    },
    "descriptions": {
      "ordered": "Siparişiniz alındı ve işleniyor",
      "inspection": "Kalite kontrolü başarıyla tamamlandı",
      "transit": "Gönderi varış noktasına doğru yola çıktı",
      "customs": "Gümrük işlemleri bekleniyor",
      "delivered": "Gönderi başarıyla teslim edildi",
      "notFound": "Gönderi takip numarası bulunamadı. Lütfen numarayı doğrulayın veya destek ile iletişime geçin."
    }
  },
  "footer": {
    "location": "İstanbul, Türkiye",
    "description": "Türkiye'den ürün tedariki ve küresel lojistikte güvenilir ortağınız. Güvenilir nakliye, tedarik ve gümrük çözümleriyle kıtaları birbirine bağlıyoruz.",
    "quickLinks": "Hızlı Bağlantılar",
    "ourServices": "Hizmetlerimiz",
    "contactUs": "Bize Ulaşın",
    "ourBrands": "Markalarımız",
    "copyright": "Zoony Group. Tüm hakları saklıdır.",
    "privacy": "Gizlilik Politikası",
    "terms": "Kullanım Şartları"
  },
  "notFound": {
    "title": "Sayfa Bulunamadı",
    "description": "Aradığınız sayfa mevcut değil veya taşınmış.",
    "backHome": "Anasayfaya Dön",
    "goBack": "Geri Dön"
  },
  "testimonials": {
    "sectionLabel": "Müşteri Başarı Hikayeleri",
    "sectionTitle": "Dünya Genelindeki İşletmeler Tarafından Güvenilen"
  },
  "process": {
    "sectionLabel": "Nasıl Çalışır",
    "sectionTitle": "Zoony ile Yolculuğunuz",
    "steps": {
      "quote": {
        "title": "Teklif İsteyin",
        "desc": "Bize neye ihtiyacınız olduğunu söyleyin ve kişiselleştirilmiş bir teklif alın"
      },
      "sourcing": {
        "title": "Ürün Tedariki",
        "desc": "Sizin için en iyi Türk üreticilerini buluyoruz"
      },
      "inspection": {
        "title": "Kalite Denetimi",
        "desc": "Sevkiyattan önce sıkı kalite kontrolü"
      },
      "shipping": {
        "title": "Nakliye",
        "desc": "Dünya çapında güvenli ve verimli taşımacılık"
      },
      "customs": {
        "title": "Gümrükleme",
        "desc": "Sorunsuz gümrük işlemleri"
      },
      "delivery": {
        "title": "Teslimat",
        "desc": "Kapınıza kadar zamanında teslimat"
      }
    }
  },
  "ports": {
    "sectionLabel": "Türk Ticaret Merkezleri",
    "sectionTitle": "Büyük Limanlar & Sanayi Bölgeleri",
    "istanbul": {
      "name": "İstanbul",
      "desc": "Türkiye'nin en büyük limanı ve ticaret merkezi"
    },
    "izmir": {
      "name": "İzmir",
      "desc": "İhracat için büyük Ege limanı"
    },
    "mersin": {
      "name": "Mersin",
      "desc": "Akdeniz kapısı"
    },
    "bursa": {
      "name": "Bursa",
      "desc": "Endüstriyel üretim merkezi"
    }
  },
  "sourcing": {
    "hero": {
      "badge": "Premium Türk Ürünleri",
      "title": "Doğrudan Türkiye'den",
      "titleHighlight": "Kaliteli Ürünler Tedarik Edin",
      "subtitle": "Onaylı Türk üreticileri ve tedarikçileriyle bağlantı kurun. Rekabetçi fiyatlandırma, kalite güvencesi ve güvenilir nakliye hizmetlerini tek bir yerde alın.",
      "requestQuote": "Teklif İsteyin",
      "browseCategories": "Kategorilere Göz Atın"
    },
    "stats": {
      "suppliers": "Onaylı Tedarikçi",
      "cities": "Türk Şehri",
      "factories": "Partner Fabrika",
      "satisfaction": "Müşteri Memnuniyeti"
    },
    "categories": {
      "label": "Ürün Kategorileri",
      "title": "Sizin İçin Neler Tedarik Edebiliriz",
      "subtitle": "Tekstilden makineye kadar, Türkiye'nin önde gelen üreticileriyle köklü ilişkilerimiz var."
    },
    "network": {
      "label": "Ağımız",
      "title": "Türkiye Genelinde Geniş Tedarikçi Ağı",
      "description": "Türkiye'nin tüm büyük sanayi bölgelerindeki üreticiler ve tedarikçilerle güçlü ilişkiler kurduk, böylece en iyi ürünleri rekabetçi fiyatlarla almanızı sağlıyoruz.",
      "feature1": {
        "title": "Onaylı Üreticiler",
        "desc": "Tüm tedarikçiler titiz doğrulama ve kalite denetimlerinden geçer"
      },
      "feature2": {
        "title": "Ulusal Kapsam",
        "desc": "Türkiye'nin tüm büyük sanayi bölgelerindeki tedarikçilere erişim"
      },
      "feature3": {
        "title": "Kalite Sertifikalı",
        "desc": "Uluslararası kalite standartlarına sahip ISO sertifikalı fabrikalar"
      }
    },
    "form": {
      "label": "Başlayın",
      "title": "Tedarik Teklifi İsteyin",
      "subtitle": "Aradığınız şeyi bize söyleyin, ekibimiz sizin için en iyi Türk tedarikçileri bulsun.",
      "name": "Tam Ad",
      "email": "E-posta Adresi",
      "company": "Şirket Adı",
      "phone": "Telefon Numarası",
      "category": "Ürün Kategorisi",
      "selectCategory": "Kategori seçin",
      "quantity": "Tahmini Miktar",
      "quantityPlaceholder": "Örn: 1000 adet, 5 konteyner",
      "message": "Ürün Gereksinimleri",
      "messagePlaceholder": "Aradığınız ürünleri, özellikleri, hedef fiyatı vb. açıklayın.",
      "submit": "Teklif İsteği Gönder",
      "success": "Teklif Talebi Gönderildi!",
      "successDesc": "Tedarik ekibimiz 24 saat içinde sizinle iletişime geçecektir."
    },
    "contact": {
      "location": "Merkez Ofis",
      "phone": "Telefon",
      "email": "E-posta"
    }
  }
}
};
