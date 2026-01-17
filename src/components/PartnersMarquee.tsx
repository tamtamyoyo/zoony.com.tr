const PartnersMarquee = () => {
  const partners = [
    { name: "Turkish Airlines Cargo", abbr: "TK" },
    { name: "Maersk Line", abbr: "MK" },
    { name: "DHL Express", abbr: "DHL" },
    { name: "FedEx Trade", abbr: "FX" },
    { name: "MSC Shipping", abbr: "MSC" },
    { name: "COSCO Shipping", abbr: "COS" },
    { name: "Hapag-Lloyd", abbr: "HL" },
    { name: "CMA CGM", abbr: "CMA" },
  ];

  const duplicatedPartners = [...partners, ...partners];

  return (
    <div className="py-12 bg-muted/50 border-y border-border overflow-hidden">
      <div className="relative">
        {/* Gradient overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-muted/50 to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-muted/50 to-transparent z-10" />
        
        {/* Marquee container */}
        <div className="flex animate-marquee">
          {duplicatedPartners.map((partner, index) => (
            <div
              key={index}
              className="flex items-center gap-4 px-12 shrink-0"
            >
              <div className="w-14 h-14 rounded-xl bg-card border border-border flex items-center justify-center">
                <span className="text-sm font-bold text-primary">{partner.abbr}</span>
              </div>
              <span className="text-muted-foreground font-medium whitespace-nowrap">
                {partner.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PartnersMarquee;
