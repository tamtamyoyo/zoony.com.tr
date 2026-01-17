import { useEffect, useState } from "react";

interface Brand {
  name: string;
  description: string;
}

const brands: Brand[] = [
  { name: "Digitaj", description: "Digital Solutions" },
  { name: "Zoony.net", description: "E-Commerce Platform" },
  { name: "Biznessli", description: "Business Services" },
  { name: "Hajatek", description: "Tech Innovation" },
  { name: "Yaryt", description: "Logistics Solutions" },
];

const BrandCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % brands.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="py-12">
      <div className="flex flex-wrap justify-center gap-8 md:gap-12">
        {brands.map((brand, index) => (
          <div
            key={brand.name}
            className={`group cursor-pointer transition-all duration-500 ${
              index === activeIndex ? "scale-110" : "opacity-60 hover:opacity-100"
            }`}
            onClick={() => setActiveIndex(index)}
          >
            <div
              className={`px-8 py-4 rounded-xl border transition-all duration-300 ${
                index === activeIndex
                  ? "bg-primary/10 border-primary"
                  : "bg-card border-border hover:border-primary/50"
              }`}
            >
              <h4
                className={`text-xl font-bold transition-colors ${
                  index === activeIndex ? "text-primary" : "text-foreground"
                }`}
              >
                {brand.name}
              </h4>
              <p className="text-sm text-muted-foreground mt-1">{brand.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Progress Indicators */}
      <div className="flex justify-center gap-2 mt-8">
        {brands.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              index === activeIndex ? "w-8 bg-primary" : "w-2 bg-muted hover:bg-muted-foreground"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default BrandCarousel;
