import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { 
  Package, 
  Truck, 
  Clock, 
  CheckCircle2, 
  User, 
  FileText, 
  Settings, 
  LogOut,
  MapPin,
  Calendar,
  ArrowRight,
  Eye,
  Download
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useLanguage } from "@/contexts/LanguageContext";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/lib/supabase";

interface Order {
  id: string;
  product: string;
  quantity: string;
  status: "processing" | "shipped" | "customs" | "delivered";
  date: string;
  total: string;
  trackingId?: string;
}

interface Shipment {
  id: string;
  orderId: string;
  origin: string;
  destination: string;
  status: "in_transit" | "customs" | "out_for_delivery" | "delivered";
  estimatedDelivery: string;
  currentLocation: string;
  carrier: string;
}

const demoOrders: Order[] = [
  { id: "ORD-2024-001", product: "Turkish Cotton Textiles", quantity: "500 units", status: "shipped", date: "2024-01-10", total: "$12,500", trackingId: "TRK-78234" },
  { id: "ORD-2024-002", product: "Premium Marble Tiles", quantity: "200 sqm", status: "customs", date: "2024-01-08", total: "$8,400", trackingId: "TRK-77891" },
  { id: "ORD-2024-003", product: "Furniture Set", quantity: "25 pieces", status: "processing", date: "2024-01-15", total: "$15,000" },
  { id: "ORD-2023-089", product: "Industrial Machinery Parts", quantity: "100 units", status: "delivered", date: "2023-12-20", total: "$22,000", trackingId: "TRK-76543" },
];

const demoShipments: Shipment[] = [
  { id: "SHP-001", orderId: "ORD-2024-001", origin: "Istanbul, Turkey", destination: "Dubai, UAE", status: "in_transit", estimatedDelivery: "2024-01-25", currentLocation: "Mediterranean Sea", carrier: "Maersk" },
  { id: "SHP-002", orderId: "ORD-2024-002", origin: "Izmir, Turkey", destination: "Riyadh, KSA", status: "customs", estimatedDelivery: "2024-01-22", currentLocation: "Jeddah Port", carrier: "MSC" },
];

const ClientPortal = () => {
  const { t, isRTL, language } = useLanguage();
  const { toast } = useToast();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [activeTab, setActiveTab] = useState("orders");
  const [orders, setOrders] = useState<Order[]>(demoOrders);
  const [shipments, setShipments] = useState<Shipment[]>(demoShipments);
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [usingDemoData, setUsingDemoData] = useState(true);

  useEffect(() => {
    if (!isLoggedIn || !email) return;

    const fetchData = async () => {
      setIsLoadingData(true);
      try {
        const { data: dbOrders, error: ordersError } = await supabase
          .from('orders')
          .select('*')
          .eq('user_email', email);

        if (ordersError) throw ordersError;

        if (dbOrders && dbOrders.length > 0) {
          const mappedOrders: Order[] = dbOrders.map(o => ({
            id: o.id,
            product: o.product,
            quantity: o.quantity,
            status: o.status as Order["status"],
            date: o.date,
            total: o.total,
            trackingId: o.tracking_id
          }));

          setOrders(mappedOrders);

          const orderIds = mappedOrders.map(o => o.id);
          const { data: dbShipments, error: shipmentsError } = await supabase
            .from('shipments')
            .select('*')
            .in('order_id', orderIds);

          if (shipmentsError) {
            console.error("Error fetching shipments from database:", shipmentsError);
            setShipments([]);
          } else if (dbShipments) {
            const mappedShipments: Shipment[] = dbShipments.map(s => ({
              id: s.id,
              orderId: s.order_id,
              origin: s.origin,
              destination: s.destination,
              status: s.status as Shipment["status"],
              estimatedDelivery: s.estimated_delivery,
              currentLocation: s.current_location,
              carrier: s.carrier
            }));
            setShipments(mappedShipments);
          }
          setUsingDemoData(false);
        } else {
          // If the login email is demo@zoony.com, fallback to demo data to show something useful
          if (email.toLowerCase().trim() === "demo@zoony.com") {
            setOrders(demoOrders);
            setShipments(demoShipments);
            setUsingDemoData(true);
          } else {
            setOrders([]);
            setShipments([]);
            setUsingDemoData(false);
          }
        }
      } catch (err) {
        console.warn("Could not query live database for orders, falling back to demo data.", err);
        setOrders(demoOrders);
        setShipments(demoShipments);
        setUsingDemoData(true);
      } finally {
        setIsLoadingData(false);
      }
    };

    fetchData();
  }, [isLoggedIn, email]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Demo login - accepts any credentials
    if (email && password) {
      setIsLoggedIn(true);
      toast({
        title: t("portal.loginSuccess"),
        description: t("portal.loginSuccessDesc"),
      });
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setEmail("");
    setPassword("");
    toast({
      title: t("portal.logoutSuccess"),
      description: t("portal.logoutSuccessDesc"),
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "processing": return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "shipped":
      case "in_transit": return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "customs": return "bg-orange-500/20 text-orange-400 border-orange-500/30";
      case "delivered": return "bg-green-500/20 text-green-400 border-green-500/30";
      case "out_for_delivery": return "bg-purple-500/20 text-purple-400 border-purple-500/30";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "processing": return <Clock className="w-4 h-4" />;
      case "shipped":
      case "in_transit": return <Truck className="w-4 h-4" />;
      case "customs": return <FileText className="w-4 h-4" />;
      case "delivered": return <CheckCircle2 className="w-4 h-4" />;
      case "out_for_delivery": return <MapPin className="w-4 h-4" />;
      default: return <Package className="w-4 h-4" />;
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-background" dir={isRTL ? "rtl" : "ltr"}>
        <Header />
        
        <section className="pt-32 pb-16 min-h-[80vh] flex items-center">
          <div className="container mx-auto px-4">
            <div className="max-w-md mx-auto">
              <Card className="bg-card border-border">
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl text-foreground">{t("portal.login.title")}</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {t("portal.login.subtitle")}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-foreground">{t("portal.login.email")}</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder={t("portal.login.emailPlaceholder")}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-secondary border-border"
                        dir={isRTL ? "rtl" : "ltr"}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password" className="text-foreground">{t("portal.login.password")}</Label>
                      <Input
                        id="password"
                        type="password"
                        placeholder={t("portal.login.passwordPlaceholder")}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="bg-secondary border-border"
                        dir={isRTL ? "rtl" : "ltr"}
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                      {t("portal.login.button")}
                    </Button>
                  </form>
                  <p className="text-center text-sm text-muted-foreground mt-6">
                    {t("portal.login.noAccount")}{" "}
                    <Link to="/contact" className="text-primary hover:underline">
                      {t("portal.login.contactUs")}
                    </Link>
                  </p>
                  <div className="mt-4 p-4 bg-muted rounded-lg">
                    <p className="text-xs text-muted-foreground text-center">
                      {t("portal.login.demoNote")}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <Footer />
        <WhatsAppButton />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background" dir={isRTL ? "rtl" : "ltr"}>
      <Header />

      <section className="pt-32 pb-16">
        <div className="container mx-auto px-4">
          {/* Welcome Header */}
          <div className={`flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 ${isRTL ? "md:flex-row-reverse" : ""}`}>
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">{t("portal.welcome")}</h1>
              <p className="text-muted-foreground">{t("portal.welcomeDesc")}</p>
              <div className={`flex items-center gap-2 mt-2 ${isRTL ? "justify-start flex-row-reverse" : ""}`}>
                <span className={`w-2.5 h-2.5 rounded-full ${usingDemoData ? "bg-amber-500" : "bg-emerald-500 animate-pulse"}`} />
                <span className="text-xs text-muted-foreground font-medium">
                  {usingDemoData ? t("portal.mode.demo") : t("portal.mode.live")}
                </span>
              </div>
            </div>
            <Button variant="outline" onClick={handleLogout} className="gap-2 border-border text-muted-foreground hover:text-foreground">
              <LogOut className="w-4 h-4" />
              {t("portal.logout")}
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
            <Card className="bg-card border-border">
              <CardContent className="p-3 sm:p-6">
                <div className={`flex items-center gap-2 sm:gap-4 ${isRTL ? "flex-row-reverse" : ""}`}>
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Package className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                  </div>
                  <div className={isRTL ? "text-right" : ""}>
                    <p className="text-xl sm:text-2xl font-bold text-foreground">{orders.length}</p>
                    <p className="text-xs sm:text-sm text-muted-foreground">{t("portal.stats.totalOrders")}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-3 sm:p-6">
                <div className={`flex items-center gap-2 sm:gap-4 ${isRTL ? "flex-row-reverse" : ""}`}>
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-blue-500/10 flex items-center justify-center shrink-0">
                    <Truck className="w-5 h-5 sm:w-6 sm:h-6 text-blue-400" />
                  </div>
                  <div className={isRTL ? "text-right" : ""}>
                    <p className="text-xl sm:text-2xl font-bold text-foreground">{orders.filter(o => o.status === 'shipped').length + shipments.filter(s => s.status === 'in_transit').length}</p>
                    <p className="text-xs sm:text-sm text-muted-foreground">{t("portal.stats.inTransit")}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-3 sm:p-6">
                <div className={`flex items-center gap-2 sm:gap-4 ${isRTL ? "flex-row-reverse" : ""}`}>
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-green-500/10 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-green-400" />
                  </div>
                  <div className={isRTL ? "text-right" : ""}>
                    <p className="text-xl sm:text-2xl font-bold text-foreground">{orders.filter(o => o.status === 'delivered').length}</p>
                    <p className="text-xs sm:text-sm text-muted-foreground">{t("portal.stats.delivered")}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-3 sm:p-6">
                <div className={`flex items-center gap-2 sm:gap-4 ${isRTL ? "flex-row-reverse" : ""}`}>
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-yellow-500/10 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400" />
                  </div>
                  <div className={isRTL ? "text-right" : ""}>
                    <p className="text-xl sm:text-2xl font-bold text-foreground">{orders.filter(o => o.status === 'processing').length}</p>
                    <p className="text-xs sm:text-sm text-muted-foreground">{t("portal.stats.processing")}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="bg-secondary border border-border w-full sm:w-auto flex-wrap h-auto p-1 gap-1">
              <TabsTrigger value="orders" className="gap-1.5 sm:gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs sm:text-sm flex-1 sm:flex-none">
                <Package className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span className="hidden xs:inline">{t("portal.tabs.orders")}</span>
                <span className="xs:hidden">{t("portal.tabs.orders")}</span>
              </TabsTrigger>
              <TabsTrigger value="shipments" className="gap-1.5 sm:gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs sm:text-sm flex-1 sm:flex-none">
                <Truck className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span className="hidden xs:inline">{t("portal.tabs.shipments")}</span>
                <span className="xs:hidden">{t("portal.tabs.shipments")}</span>
              </TabsTrigger>
              <TabsTrigger value="account" className="gap-1.5 sm:gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs sm:text-sm flex-1 sm:flex-none">
                <User className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span className="hidden xs:inline">{t("portal.tabs.account")}</span>
                <span className="xs:hidden">{t("portal.tabs.account")}</span>
              </TabsTrigger>
            </TabsList>

            {/* Orders Tab */}
            <TabsContent value="orders" className="space-y-4">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">{t("portal.orders.title")}</CardTitle>
                  <CardDescription className="text-muted-foreground">{t("portal.orders.subtitle")}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div key={order.id} className="p-4 bg-secondary rounded-lg border border-border">
                        <div className={`flex flex-col md:flex-row justify-between gap-4 ${isRTL ? "md:flex-row-reverse" : ""}`}>
                          <div className={`space-y-2 ${isRTL ? "text-right" : ""}`}>
                            <div className={`flex items-center gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                              <span className="font-mono text-sm text-primary">{order.id}</span>
                              <Badge className={getStatusColor(order.status)}>
                                {getStatusIcon(order.status)}
                                <span className={isRTL ? "mr-1" : "ml-1"}>{t(`portal.status.${order.status}`)}</span>
                              </Badge>
                            </div>
                            <h4 className="font-semibold text-foreground">{order.product}</h4>
                            <p className="text-sm text-muted-foreground">{order.quantity}</p>
                          </div>
                          <div className={`flex flex-col md:items-end gap-2 ${isRTL ? "md:items-start" : ""}`}>
                            <span className="text-lg font-bold text-foreground">{order.total}</span>
                            <span className={`text-sm text-muted-foreground flex items-center gap-1 ${isRTL ? "flex-row-reverse" : ""}`}>
                              <Calendar className="w-4 h-4" />
                              {new Date(order.date).toLocaleDateString(language === "ar" ? "ar-SA" : "en-US")}
                            </span>
                            <div className={`flex gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                              <Button variant="outline" size="sm" className="gap-1 border-border">
                                <Eye className="w-4 h-4" />
                                {t("portal.orders.viewDetails")}
                              </Button>
                              <Button variant="outline" size="sm" className="gap-1 border-border">
                                <Download className="w-4 h-4" />
                                {t("portal.orders.invoice")}
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Shipments Tab */}
            <TabsContent value="shipments" className="space-y-4">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">{t("portal.shipments.title")}</CardTitle>
                  <CardDescription className="text-muted-foreground">{t("portal.shipments.subtitle")}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {shipments.map((shipment) => (
                      <div key={shipment.id} className="p-6 bg-secondary rounded-lg border border-border">
                        <div className={`flex flex-col gap-4 ${isRTL ? "text-right" : ""}`}>
                          <div className={`flex items-center justify-between ${isRTL ? "flex-row-reverse" : ""}`}>
                            <div className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
                              <span className="font-mono text-sm text-primary">{shipment.id}</span>
                              <span className="text-muted-foreground">•</span>
                              <span className="text-sm text-muted-foreground">{shipment.orderId}</span>
                            </div>
                            <Badge className={getStatusColor(shipment.status)}>
                              {getStatusIcon(shipment.status)}
                              <span className={isRTL ? "mr-1" : "ml-1"}>{t(`portal.status.${shipment.status}`)}</span>
                            </Badge>
                          </div>

                          {/* Route visualization */}
                          <div className={`flex items-center gap-4 ${isRTL ? "flex-row-reverse" : ""}`}>
                            <div className={isRTL ? "text-left" : ""}>
                              <p className="text-sm text-muted-foreground">{t("portal.shipments.origin")}</p>
                              <p className="font-medium text-foreground">{shipment.origin}</p>
                            </div>
                            <div className="flex-1 flex items-center gap-2 px-4">
                              <div className="h-px bg-border flex-1" />
                              <Truck className="w-5 h-5 text-primary animate-pulse" />
                              <div className="h-px bg-border flex-1" />
                            </div>
                            <div className={isRTL ? "text-right" : "text-right"}>
                              <p className="text-sm text-muted-foreground">{t("portal.shipments.destination")}</p>
                              <p className="font-medium text-foreground">{shipment.destination}</p>
                            </div>
                          </div>

                          <div className={`grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-border ${isRTL ? "text-right" : ""}`}>
                            <div>
                              <p className="text-sm text-muted-foreground">{t("portal.shipments.currentLocation")}</p>
                              <p className="font-medium text-foreground">{shipment.currentLocation}</p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">{t("portal.shipments.carrier")}</p>
                              <p className="font-medium text-foreground">{shipment.carrier}</p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">{t("portal.shipments.eta")}</p>
                              <p className="font-medium text-foreground">
                                {new Date(shipment.estimatedDelivery).toLocaleDateString(language === "ar" ? "ar-SA" : "en-US")}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Account Tab */}
            <TabsContent value="account" className="space-y-4">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">{t("portal.account.title")}</CardTitle>
                  <CardDescription className="text-muted-foreground">{t("portal.account.subtitle")}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-foreground">{t("portal.account.fullName")}</Label>
                      <Input defaultValue="Ahmed Mohammed" className="bg-secondary border-border" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-foreground">{t("portal.account.email")}</Label>
                      <Input defaultValue={email || "demo@zoony.com"} className="bg-secondary border-border" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-foreground">{t("portal.account.company")}</Label>
                      <Input defaultValue="Demo Trading Co." className="bg-secondary border-border" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-foreground">{t("portal.account.phone")}</Label>
                      <Input defaultValue="+971 50 123 4567" className="bg-secondary border-border" />
                    </div>
                  </div>
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    <Settings className={`w-4 h-4 ${isRTL ? "ml-2" : "mr-2"}`} />
                    {t("portal.account.save")}
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default ClientPortal;
