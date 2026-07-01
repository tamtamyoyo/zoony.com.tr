import { useState } from "react";
import { Search, Package, Truck, CheckCircle, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/lib/supabase";
import { useLanguage } from "@/contexts/LanguageContext";

interface TrackingStep {
  icon: typeof Package;
  title: string;
  description: string;
  date: string;
  completed: boolean;
}

const OrderTracking = () => {
  const { t, isRTL, language } = useLanguage();
  const [trackingId, setTrackingId] = useState("");
  const [isTracking, setIsTracking] = useState(false);
  const [trackingResult, setTrackingResult] = useState<TrackingStep[] | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  const handleTrack = async () => {
    if (!trackingId.trim()) return;
    
    setIsTracking(true);
    setErrorMsg("");
    setTrackingResult(null);
    
    try {
      const { data: dbShipment, error } = await supabase
        .from('shipments')
        .select('*')
        .eq('id', trackingId.trim())
        .maybeSingle();

      if (error) throw error;

      if (dbShipment) {
        const status = dbShipment.status; // 'in_transit' | 'customs' | 'out_for_delivery' | 'delivered'
        const steps: TrackingStep[] = [
          {
            icon: Package,
            title: t("tracking.steps.ordered"),
            description: t("tracking.descriptions.ordered"),
            date: new Date(dbShipment.created_at || Date.now()).toLocaleDateString(language === "ar" ? "ar-SA" : "en-US"),
            completed: true,
          },
          {
            icon: CheckCircle,
            title: t("portal.status.processing"),
            description: t("tracking.descriptions.inspection"),
            date: new Date(dbShipment.created_at || Date.now()).toLocaleDateString(language === "ar" ? "ar-SA" : "en-US"),
            completed: true,
          },
          {
            icon: Truck,
            title: t("tracking.steps.shipped"),
            description: `${t("tracking.descriptions.transit")} (${t("portal.shipments.carrier")}: ${dbShipment.carrier})`,
            date: status === 'in_transit' || status === 'customs' || status === 'out_for_delivery' || status === 'delivered'
              ? t("portal.status.shipped")
              : "Pending",
            completed: status === 'in_transit' || status === 'customs' || status === 'out_for_delivery' || status === 'delivered',
          },
          {
            icon: MapPin,
            title: t("tracking.steps.customs"),
            description: `${t("tracking.descriptions.customs")} (${t("portal.shipments.currentLocation")}: ${dbShipment.current_location})`,
            date: status === 'customs' || status === 'out_for_delivery' || status === 'delivered'
              ? "Cleared"
              : "Awaiting Clearance",
            completed: status === 'customs' || status === 'out_for_delivery' || status === 'delivered',
          },
          {
            icon: CheckCircle,
            title: t("tracking.steps.delivered"),
            description: `${t("portal.shipments.destination")}: ${dbShipment.destination}`,
            date: status === 'delivered' 
              ? t("portal.status.delivered") 
              : `${t("portal.shipments.eta")}: ${new Date(dbShipment.estimated_delivery).toLocaleDateString(language === "ar" ? "ar-SA" : "en-US")}`,
            completed: status === 'delivered',
          }
        ];
        setTrackingResult(steps);
      } else {
        const idLower = trackingId.trim().toLowerCase();
        if (idLower === "shp-001" || idLower === "shp-002" || idLower === "trk-78234" || idLower === "trk-77891") {
          const isSecond = idLower === "shp-002" || idLower === "trk-77891";
          setTrackingResult([
            {
              icon: Package,
              title: t("tracking.steps.ordered"),
              description: t("tracking.descriptions.ordered"),
              date: "Dec 28, 2025 - 10:30 AM",
              completed: true,
            },
            {
              icon: CheckCircle,
              title: t("portal.status.processing"),
              description: t("tracking.descriptions.inspection"),
              date: "Dec 29, 2025 - 2:15 PM",
              completed: true,
            },
            {
              icon: Truck,
              title: t("tracking.steps.shipped"),
              description: t("tracking.descriptions.transit"),
              date: "Dec 30, 2025 - 8:00 AM",
              completed: true,
            },
            {
              icon: MapPin,
              title: t("tracking.steps.customs"),
              description: t("tracking.descriptions.customs"),
              date: isSecond ? "Estimated: Jan 22, 2026" : "Estimated: Jan 25, 2026",
              completed: isSecond,
            },
          ]);
        } else {
          setErrorMsg(t("tracking.descriptions.notFound"));
        }
      }
    } catch (err) {
      console.warn("Could not query shipments table, running in mock simulation mode:", err);
      setTimeout(() => {
        setTrackingResult([
          {
            icon: Package,
            title: t("tracking.steps.ordered"),
            description: t("tracking.descriptions.ordered"),
            date: "Dec 28, 2025 - 10:30 AM",
            completed: true,
          },
          {
            icon: CheckCircle,
            title: t("portal.status.processing"),
            description: t("tracking.descriptions.inspection"),
            date: "Dec 29, 2025 - 2:15 PM",
            completed: true,
          },
          {
            icon: Truck,
            title: t("tracking.steps.shipped"),
            description: t("tracking.descriptions.transit"),
            date: "Dec 30, 2025 - 8:00 AM",
            completed: true,
          },
          {
            icon: MapPin,
            title: t("tracking.steps.customs"),
            description: t("tracking.descriptions.customs"),
            date: "Estimated: Jan 2, 2026",
            completed: false,
          },
        ]);
      }, 1000);
    } finally {
      setIsTracking(false);
    }
  };

  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {t("tracking.title")}
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              {t("tracking.subtitle")}
            </p>
          </div>

          {/* Tracking Form */}
          <div className="bg-card rounded-2xl p-8 border border-border card-glow">
            <div className={`flex flex-col md:flex-row gap-4 mb-8 ${isRTL ? "md:flex-row-reverse" : ""}`}>
              <Input
                placeholder={t("tracking.placeholder")}
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleTrack()}
                className="flex-1 h-14 bg-secondary border-border text-lg"
                dir={isRTL ? "rtl" : "ltr"}
              />
              <Button
                onClick={handleTrack}
                disabled={isTracking}
                className="h-14 px-8 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold glow"
              >
                {isTracking ? (
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                    {language === "ar" ? "جاري التتبع..." : language === "tr" ? "Takip ediliyor..." : "Tracking..."}
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Search className="w-5 h-5" />
                    {t("tracking.button")}
                  </div>
                )}
              </Button>
            </div>

            {errorMsg && (
              <div className="text-center p-4 bg-destructive/10 border border-destructive/20 rounded-xl text-destructive text-sm font-medium animate-fade-in mb-4">
                {errorMsg}
              </div>
            )}

            {/* Tracking Results */}
            {trackingResult && (
              <div className="animate-fade-in" dir={isRTL ? "rtl" : "ltr"}>
                <div className={`flex items-center gap-3 mb-6 pb-6 border-b border-border ${isRTL ? "flex-row-reverse text-right" : ""}`}>
                  <Package className="w-6 h-6 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">
                      {language === "ar" ? "رقم التتبع" : language === "tr" ? "Takip Numarası" : "Tracking ID"}
                    </p>
                    <p className="text-foreground font-semibold">{trackingId}</p>
                  </div>
                </div>

                <div className="space-y-0">
                  {trackingResult.map((step, index) => {
                    const Icon = step.icon;
                    const isLast = index === trackingResult.length - 1;
                    
                    return (
                      <div key={index} className="relative flex gap-4">
                        {/* Timeline line */}
                        {!isLast && (
                          <div
                            className={`absolute top-12 w-0.5 h-[calc(100%-8px)] ${
                              isRTL ? "right-5" : "left-5"
                            } ${
                              step.completed ? "bg-primary" : "bg-border"
                            }`}
                          />
                        )}

                        {/* Icon */}
                        <div
                          className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                            step.completed
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>

                        {/* Content */}
                        <div className={`pb-8 ${isRTL ? "text-right pr-2" : "pl-2"}`}>
                          <h4
                            className={`font-semibold ${
                              step.completed ? "text-foreground" : "text-muted-foreground"
                            }`}
                          >
                            {step.title}
                          </h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            {step.description}
                          </p>
                          <p className="text-xs text-primary mt-2">{step.date}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrderTracking;
