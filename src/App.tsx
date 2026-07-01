import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { LanguageProvider } from "@/contexts/LanguageContext";

// Lazy load pages
const Index = lazy(() => import("./pages/Index"));
const Services = lazy(() => import("./pages/Services"));
const TurkeySourcing = lazy(() => import("./pages/TurkeySourcing"));
const Certifications = lazy(() => import("./pages/Certifications"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const ClientPortal = lazy(() => import("./pages/ClientPortal"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Sourcing = lazy(() => import("./pages/services/Sourcing"));
const Inspection = lazy(() => import("./pages/services/Inspection"));
const Shipping = lazy(() => import("./pages/services/Shipping"));
const Customs = lazy(() => import("./pages/services/Customs"));
const Tools = lazy(() => import("./pages/Tools"));
const News = lazy(() => import("./pages/News"));
const FAQ = lazy(() => import("./pages/FAQ"));
const Consulting = lazy(() => import("./pages/services/Consulting"));
const QualityControl = lazy(() => import("./pages/services/QualityControl"));
const Pricing = lazy(() => import("./pages/Pricing"));
const PricingCalculator = lazy(() => import("./pages/PricingCalculator"));
const QuoteRequest = lazy(() => import("./pages/QuoteRequest"));
const Team = lazy(() => import("./pages/Team"));
const Catalogs = lazy(() => import("./pages/Catalogs"));

const queryClient = new QueryClient();

// Loading component
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <HelmetProvider>
      <LanguageProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/services" element={<Services />} />
                <Route path="/services/sourcing" element={<Sourcing />} />
                <Route path="/services/inspection" element={<Inspection />} />
                <Route path="/services/shipping" element={<Shipping />} />
                <Route path="/services/customs" element={<Customs />} />
                <Route path="/services/consulting" element={<Consulting />} />
                <Route path="/services/quality-control" element={<QualityControl />} />
                <Route path="/turkey-sourcing" element={<TurkeySourcing />} />
                <Route path="/certifications" element={<Certifications />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/tools" element={<Tools />} />
                <Route path="/news" element={<News />} />
                <Route path="/faq" element={<FAQ />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/pricing-calculator" element={<PricingCalculator />} />
                <Route path="/quote-request" element={<QuoteRequest />} />
                <Route path="/team" element={<Team />} />
                <Route path="/catalogs" element={<Catalogs />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:id" element={<BlogPost />} />
                <Route path="/portal" element={<ClientPortal />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </BrowserRouter>
        </TooltipProvider>
      </LanguageProvider>
    </HelmetProvider>
  </QueryClientProvider>
);

export default App;
