import { useState } from "react";
import { Search, Package, Truck, CheckCircle, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface TrackingStep {
  icon: typeof Package;
  title: string;
  description: string;
  date: string;
  completed: boolean;
}

const OrderTracking = () => {
  const [trackingId, setTrackingId] = useState("");
  const [isTracking, setIsTracking] = useState(false);
  const [trackingResult, setTrackingResult] = useState<TrackingStep[] | null>(null);

  const handleTrack = () => {
    if (!trackingId.trim()) return;
    
    setIsTracking(true);
    
    // Simulated tracking data
    setTimeout(() => {
      setTrackingResult([
        {
          icon: Package,
          title: "Order Received",
          description: "Your order has been received and is being processed",
          date: "Dec 28, 2025 - 10:30 AM",
          completed: true,
        },
        {
          icon: CheckCircle,
          title: "Inspection Complete",
          description: "Quality inspection passed successfully",
          date: "Dec 29, 2025 - 2:15 PM",
          completed: true,
        },
        {
          icon: Truck,
          title: "In Transit",
          description: "Shipment is on its way to destination",
          date: "Dec 30, 2025 - 8:00 AM",
          completed: true,
        },
        {
          icon: MapPin,
          title: "Customs Clearance",
          description: "Awaiting customs processing",
          date: "Estimated: Jan 2, 2026",
          completed: false,
        },
      ]);
      setIsTracking(false);
    }, 1500);
  };

  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Track Your <span className="text-primary">Shipment</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Enter your tracking number to get real-time updates on your shipment status
            </p>
          </div>

          {/* Tracking Form */}
          <div className="bg-card rounded-2xl p-8 border border-border card-glow">
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <Input
                placeholder="Enter your tracking ID (e.g., ZN-2025-12345)"
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleTrack()}
                className="flex-1 h-14 bg-secondary border-border text-lg"
              />
              <Button
                onClick={handleTrack}
                disabled={isTracking}
                className="h-14 px-8 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold glow"
              >
                {isTracking ? (
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                    Tracking...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Search className="w-5 h-5" />
                    Track Order
                  </div>
                )}
              </Button>
            </div>

            {/* Tracking Results */}
            {trackingResult && (
              <div className="animate-fade-in">
                <div className="flex items-center gap-3 mb-6 pb-6 border-b border-border">
                  <Package className="w-6 h-6 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Tracking ID</p>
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
                            className={`absolute left-5 top-12 w-0.5 h-[calc(100%-8px)] ${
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
                        <div className="pb-8">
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
