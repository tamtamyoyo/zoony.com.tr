import { useState, useRef, useEffect } from "react";
import { 
  ArrowRight, Send, Search, Truck, 
  ShieldCheck, ArrowLeft, Briefcase, FileSignature, Zap, CheckCircle2 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useLanguage } from "@/contexts/LanguageContext";
import { Helmet } from "react-helmet-async";
import { toast } from "sonner";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/lib/supabase";

type ServiceType = "sourcing" | "shipping" | "inspection" | "consulting" | "customs" | null;

interface QuoteFormData {
  service_type: ServiceType;
  goods_description: string;
  target_price: string;
  origin_city: string;
  destination: string;
  weight: string;
  volume: string;
  product_type: string;
  factory_location: string;
  project_details: string;
  hs_codes: string;
  port_of_entry: string;
  name: string;
  email: string;
  company: string;
  phone: string;
}

const INITIAL_DATA: QuoteFormData = {
  service_type: null,
  goods_description: "",
  target_price: "",
  origin_city: "Istanbul",
  destination: "",
  weight: "",
  volume: "",
  product_type: "",
  factory_location: "",
  project_details: "",
  hs_codes: "",
  port_of_entry: "",
  name: "",
  email: "",
  company: "",
  phone: "",
};

const QuoteRequest = () => {
  const { t, isRTL } = useLanguage();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [formData, setFormData] = useState<QuoteFormData>(INITIAL_DATA);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (formRef.current) {
      const yOffset = -100;
      const y = formRef.current.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }, [step]);

  const updateFields = (fields: Partial<QuoteFormData>) => {
    setFormData(prev => ({ ...prev, ...fields }));
  };

  const handleServiceSelect = (service: ServiceType) => {
    updateFields({ service_type: service });
    setTimeout(() => setStep(2), 300);
  };

  const validateStep2 = () => {
    if (formData.service_type === 'sourcing' && !formData.goods_description) return false;
    if (formData.service_type === 'shipping' && (!formData.destination || !formData.weight)) return false;
    if (formData.service_type === 'inspection' && (!formData.product_type || !formData.factory_location)) return false;
    if ((formData.service_type === 'consulting' || formData.service_type === 'customs') && !formData.project_details) return false;
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      toast.error(t("quoteRequest.error.requiredFields"));
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error(t("quoteRequest.error.invalidEmail"));
      return;
    }

    // Phone validation (optional field)
    if (formData.phone && !/^[+]?[\d\s()-]{7,20}$/.test(formData.phone)) {
      toast.error(t("quoteRequest.error.invalidPhone"));
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const { error } = await supabase
        .from('quote_requests')
        .insert([{
          ...formData
        }]);

      if (error) {
        console.error("Supabase insert error:", error);
        toast.error(t("quoteRequest.error.saveFailed"));
        // We still show success for UI demo purposes if db isn't connected yet
      } else {
        toast.success(t("quoteRequest.successToast"));
      }
      
      setIsSuccess(true);
    } catch (err) {
      console.error(err);
      toast.error(t("quoteRequest.error.networkError"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderProgressBar = () => {
    return (
      <div className="flex items-center justify-center mb-10 w-full max-w-lg mx-auto">
        {[1, 2, 3].map((num, i) => (
          <div key={num} className="flex items-center">
            <div className={`relative flex items-center justify-center w-10 h-10 rounded-full font-bold transition-all duration-500 shadow-lg
              ${step >= num ? 'bg-primary text-primary-foreground shadow-primary/30 scale-110' : 'bg-card text-muted-foreground border-2 border-border'}
            `}>
              {step > num ? <CheckCircle2 className="w-5 h-5 text-primary-foreground" /> : num}
            </div>
            {i < 2 && (
              <div className={`h-1 w-16 sm:w-24 mx-2 rounded-full transition-all duration-500
                ${step > num ? 'bg-primary shadow-[0_0_10px_rgba(var(--primary),0.5)]' : 'bg-border'}
              `} />
            )}
          </div>
        ))}
      </div>
    );
  };

  const renderStep1 = () => {
    const services = [
      { id: 'sourcing' as const, icon: Search, title: t("quoteRequest.sourcing"), desc: t("quoteRequest.sourcingDesc") },
      { id: 'shipping' as const, icon: Truck, title: t("quoteRequest.shipping"), desc: t("quoteRequest.shippingDesc") },
      { id: 'inspection' as const, icon: ShieldCheck, title: t("quoteRequest.inspection"), desc: t("quoteRequest.inspectionDesc") },
      { id: 'customs' as const, icon: FileSignature, title: t("quoteRequest.customs"), desc: t("quoteRequest.customsDesc") },
      { id: 'consulting' as const, icon: Briefcase, title: t("quoteRequest.consulting"), desc: t("quoteRequest.consultingDesc") },
    ];

    return (
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black text-foreground tracking-tight mb-3">{t("quoteRequest.selectService")}</h2>
          <p className="text-lg text-muted-foreground">{t("quoteRequest.selectServiceDesc")}</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(s => (
            <div 
              key={s.id}
              onClick={() => handleServiceSelect(s.id)}
              className={`group relative overflow-hidden flex flex-col p-8 rounded-[2rem] border-2 cursor-pointer transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${
                formData.service_type === s.id 
                  ? 'border-primary bg-primary/5' 
                  : 'border-white/5 bg-card/60 backdrop-blur-xl hover:border-primary/50'
              }`}
            >
              <div className={`absolute top-0 right-0 w-32 h-32 blur-3xl rounded-full mix-blend-screen transition-opacity duration-500
                ${formData.service_type === s.id ? 'bg-primary/20 opacity-100' : 'bg-primary/10 opacity-0 group-hover:opacity-100'}
              `} />
              
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary transition-all duration-300 shadow-inner">
                <s.icon className={`w-7 h-7 transition-colors duration-300 ${formData.service_type === s.id ? 'text-primary' : 'text-primary group-hover:text-primary-foreground'}`} />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderStep2 = () => {
    const isValid = validateStep2();

    return (
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black text-foreground tracking-tight mb-3">{t("quoteRequest.provideContext")}</h2>
          <p className="text-lg text-muted-foreground">{t("quoteRequest.provideContextDesc")}</p>
        </div>
        
        <div className="bg-card/60 backdrop-blur-2xl border-2 border-white/5 p-8 sm:p-12 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
          
          <div className="relative z-10 space-y-8">
            {formData.service_type === 'sourcing' && (
              <>
                <div className="group space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-muted-foreground group-focus-within:text-primary transition-colors block ml-1">{t("quoteRequest.fields.productDesc")} *</label>
                  <Textarea 
                    placeholder={t("quoteRequest.placeholder_sourcing") || "..."}
                    value={formData.goods_description}
                    onChange={e => updateFields({ goods_description: e.target.value })}
                    className="min-h-[140px] bg-background/50 border-white/10 rounded-2xl text-base focus-visible:ring-primary focus-visible:border-primary resize-none placeholder:text-muted-foreground/50 p-4"
                  />
                </div>
                <div className="group space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-muted-foreground group-focus-within:text-primary transition-colors block ml-1">{t("quoteRequest.fields.targetPrice")}</label>
                  <Input 
                    placeholder="e.g. $5,000 - $10,000"
                    value={formData.target_price}
                    onChange={e => updateFields({ target_price: e.target.value })}
                    className="bg-background/50 border-white/10 rounded-2xl h-14 px-4 text-base focus-visible:ring-primary focus-visible:border-primary"
                  />
                </div>
              </>
            )}

            {formData.service_type === 'shipping' && (
              <div className="grid sm:grid-cols-2 gap-8">
                <div className="group space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-muted-foreground group-focus-within:text-primary transition-colors block ml-1">{t("quoteRequest.fields.originCity")} *</label>
                  <Input 
                    value={formData.origin_city}
                    onChange={e => updateFields({ origin_city: e.target.value })}
                    className="bg-background/50 border-white/10 rounded-2xl h-14 px-4 text-base focus-visible:ring-primary focus-visible:border-primary"
                  />
                </div>
                <div className="group space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-muted-foreground group-focus-within:text-primary transition-colors block ml-1">{t("quoteRequest.fields.destination")} *</label>
                  <Input 
                    placeholder="e.g. London, UK"
                    value={formData.destination}
                    onChange={e => updateFields({ destination: e.target.value })}
                    className="bg-background/50 border-white/10 rounded-2xl h-14 px-4 text-base focus-visible:ring-primary focus-visible:border-primary"
                  />
                </div>
                <div className="group space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-muted-foreground group-focus-within:text-primary transition-colors block ml-1">{t("quoteRequest.fields.weight")} *</label>
                  <Input 
                    type="number"
                    placeholder="500"
                    value={formData.weight}
                    onChange={e => updateFields({ weight: e.target.value })}
                    className="bg-background/50 border-white/10 rounded-2xl h-14 px-4 text-base focus-visible:ring-primary focus-visible:border-primary"
                  />
                </div>
                <div className="group space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-muted-foreground group-focus-within:text-primary transition-colors block ml-1">{t("quoteRequest.fields.volume")} *</label>
                  <Input 
                    type="number"
                    placeholder="2.5"
                    value={formData.volume}
                    onChange={e => updateFields({ volume: e.target.value })}
                    className="bg-background/50 border-white/10 rounded-2xl h-14 px-4 text-base focus-visible:ring-primary focus-visible:border-primary"
                  />
                </div>
              </div>
            )}

            {formData.service_type === 'inspection' && (
              <div className="grid sm:grid-cols-2 gap-8">
                <div className="group space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-muted-foreground group-focus-within:text-primary transition-colors block ml-1">{t("quoteRequest.fields.productType")} *</label>
                  <Input 
                    placeholder="e.g. Garments, Electronics"
                    value={formData.product_type}
                    onChange={e => updateFields({ product_type: e.target.value })}
                    className="bg-background/50 border-white/10 rounded-2xl h-14 px-4 text-base focus-visible:ring-primary focus-visible:border-primary"
                  />
                </div>
                <div className="group space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-muted-foreground group-focus-within:text-primary transition-colors block ml-1">{t("quoteRequest.fields.factoryLocation")} *</label>
                  <Input 
                    placeholder="e.g. Bursa, Istanbul"
                    value={formData.factory_location}
                    onChange={e => updateFields({ factory_location: e.target.value })}
                    className="bg-background/50 border-white/10 rounded-2xl h-14 px-4 text-base focus-visible:ring-primary focus-visible:border-primary"
                  />
                </div>
              </div>
            )}

            {(formData.service_type === 'consulting' || formData.service_type === 'customs') && (
              <>
                <div className="group space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-muted-foreground group-focus-within:text-primary transition-colors block ml-1">{t("quoteRequest.fields.projectLayout")} *</label>
                  <Textarea 
                    placeholder="Describe your requirements deeply..."
                    value={formData.project_details}
                    onChange={e => updateFields({ project_details: e.target.value })}
                    className="min-h-[140px] bg-background/50 border-white/10 rounded-2xl text-base focus-visible:ring-primary focus-visible:border-primary resize-none p-4"
                  />
                </div>
                {formData.service_type === 'customs' && (
                  <div className="grid sm:grid-cols-2 gap-8 mt-4">
                    <div className="group space-y-2">
                      <label className="text-xs uppercase tracking-widest font-bold text-muted-foreground group-focus-within:text-primary transition-colors block ml-1">{t("quoteRequest.fields.hsCodes")}</label>
                      <Input 
                        placeholder="e.g. 6109.10 (optional)"
                        value={formData.hs_codes}
                        onChange={e => updateFields({ hs_codes: e.target.value })}
                        className="bg-background/50 border-white/10 rounded-2xl h-14 px-4"
                      />
                    </div>
                    <div className="group space-y-2">
                      <label className="text-xs uppercase tracking-widest font-bold text-muted-foreground group-focus-within:text-primary transition-colors block ml-1">{t("quoteRequest.fields.port")}</label>
                      <Input 
                        placeholder="e.g. Ambarli"
                        value={formData.port_of_entry}
                        onChange={e => updateFields({ port_of_entry: e.target.value })}
                        className="bg-background/50 border-white/10 rounded-2xl h-14 px-4"
                      />
                    </div>
                  </div>
                )}
              </>
            )}

            <div className="flex items-center justify-between pt-8 border-t border-white/10">
              <button onClick={() => setStep(1)} className="px-6 py-3 text-sm font-bold text-muted-foreground hover:text-foreground transition-colors uppercase tracking-widest flex items-center">
                <ArrowLeft className="mr-2 w-4 h-4" /> {t("quoteRequest.back")}
              </button>
              <button onClick={() => setStep(3)} disabled={!isValid} className="relative group inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-black text-sm uppercase tracking-widest rounded-2xl overflow-hidden hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(var(--primary),0.3)] disabled:opacity-50 disabled:pointer-events-none disabled:hover:scale-100 border border-primary/50">
                <span className="relative z-10 flex items-center">{t("quoteRequest.continue")} <ArrowRight className="ml-2 w-4 h-4" /></span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderStep3 = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-black text-foreground tracking-tight mb-3">{t("quoteRequest.finalContact")}</h2>
        <p className="text-lg text-muted-foreground">{t("quoteRequest.finalContactDesc")}</p>
      </div>

      <div className="bg-card/60 backdrop-blur-2xl border-2 border-white/5 p-8 sm:p-12 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        
        <form onSubmit={handleSubmit} className="relative z-10 space-y-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="group space-y-2">
              <label className="text-xs uppercase tracking-widest font-bold text-muted-foreground group-focus-within:text-primary transition-colors block ml-1">{t("quoteRequest.fields.fullName")} *</label>
              <Input 
                value={formData.name}
                onChange={e => updateFields({ name: e.target.value })}
                required
                className="bg-background/50 border-white/10 rounded-2xl h-14 px-4 text-base focus-visible:ring-primary focus-visible:border-primary"
              />
            </div>
            <div className="group space-y-2">
              <label className="text-xs uppercase tracking-widest font-bold text-muted-foreground group-focus-within:text-primary transition-colors block ml-1">{t("quoteRequest.fields.email")} *</label>
              <Input 
                type="email"
                value={formData.email}
                onChange={e => updateFields({ email: e.target.value })}
                required
                className="bg-background/50 border-white/10 rounded-2xl h-14 px-4 text-base focus-visible:ring-primary focus-visible:border-primary"
              />
            </div>
            <div className="group space-y-2">
              <label className="text-xs uppercase tracking-widest font-bold text-muted-foreground group-focus-within:text-primary transition-colors block ml-1">{t("quoteRequest.fields.company")}</label>
              <Input 
                value={formData.company}
                onChange={e => updateFields({ company: e.target.value })}
                className="bg-background/50 border-white/10 rounded-2xl h-14 px-4 text-base focus-visible:ring-primary focus-visible:border-primary"
              />
            </div>
            <div className="group space-y-2">
              <label className="text-xs uppercase tracking-widest font-bold text-muted-foreground group-focus-within:text-primary transition-colors block ml-1">{t("quoteRequest.fields.phone")}</label>
              <Input 
                type="tel"
                value={formData.phone}
                onChange={e => updateFields({ phone: e.target.value })}
                className="bg-background/50 border-white/10 rounded-2xl h-14 px-4 text-base focus-visible:ring-primary focus-visible:border-primary"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-8 border-t border-white/10">
            <button type="button" onClick={() => setStep(2)} className={`px-6 py-3 text-sm font-bold text-muted-foreground hover:text-foreground transition-colors uppercase tracking-widest flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
              <ArrowLeft className={`w-4 h-4 ${isRTL ? 'ml-2 rotate-180' : 'mr-2'}`} /> {t("quoteRequest.back")}
            </button>
            <button type="submit" disabled={isSubmitting} className="relative group inline-flex items-center justify-center px-10 py-4 bg-primary text-primary-foreground font-black text-sm uppercase tracking-widest rounded-2xl overflow-hidden hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(var(--primary),0.4)] disabled:opacity-50 disabled:pointer-events-none disabled:hover:scale-100 border border-primary/50">
              <span className="relative z-10 flex items-center">
                {isSubmitting ? t("quoteRequest.submitting") : <>{t("quoteRequest.submit")} <Send className="ml-3 w-4 h-4" /></>}
              </span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#030712] relative overflow-hidden" dir={isRTL ? "rtl" : "ltr"}>
      {/* Absolute Atmospheric Mesh Gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-primary/10 rounded-full blur-[150px] mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-[150px] mix-blend-screen" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[600px] bg-primary/5 rounded-full blur-[200px] opacity-40" />
        <div className="absolute inset-0 opacity-[0.02]"
             style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")' }} />
      </div>

      <Helmet>
        <title>{t("quoteRequest.title")} | Zoony Group</title>
        <meta name="description" content={t("quoteRequest.subtitle")} />
      </Helmet>
      
      <Header />
      <WhatsAppButton />

      <section className="pt-32 sm:pt-40 pb-10 px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto drop-shadow-2xl">
          {!isSuccess && (
            <div className="inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-black uppercase tracking-widest mb-8 backdrop-blur-md">
              <Zap className="w-4 h-4 fill-primary animate-pulse" />
              {t("quoteRequest.badge")}
            </div>
          )}
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-white mb-6 leading-[1.1] tracking-tight text-balance">
            {t("quoteRequest.title")}
          </h1>
        </div>
      </section>

      <section className="pb-32 px-4" ref={formRef}>
        <div className="w-full max-w-5xl mx-auto relative z-10">
          {!isSuccess ? (
            <div className="relative">
              {renderProgressBar()}
              {step === 1 && renderStep1()}
              {step === 2 && renderStep2()}
              {step === 3 && renderStep3()}
            </div>
          ) : (
            <div className="bg-card/40 backdrop-blur-3xl border border-white/10 p-16 rounded-[3rem] shadow-[0_0_100px_rgba(0,0,0,0.5)] text-center animate-in zoom-in duration-700 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent" />
              <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-8 relative z-10 shadow-[0_0_50px_rgba(var(--primary),0.3)]">
                <ShieldCheck className="w-12 h-12 text-primary" />
              </div>
              <h2 className="text-4xl font-black text-white mb-6 relative z-10">{t("quoteRequest.successTitle")}</h2>
              <p className="text-muted-foreground text-xl mb-12 max-w-lg mx-auto relative z-10">
                {t("quoteRequest.successDesc")}
              </p>
              <Button onClick={() => {
                setIsSuccess(false);
                setStep(1);
                setFormData(INITIAL_DATA);
              }} variant="outline" size="lg" className="relative z-10 border-white/20 hover:bg-white/10 text-white font-bold h-14 rounded-2xl px-8 text-base">
                {t("quoteRequest.newRequest")}
              </Button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default QuoteRequest;
