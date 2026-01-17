const FloatingShapes = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Geometric shapes */}
      <div
        className="absolute top-20 left-10 w-16 h-16 border border-primary/20 rotate-45 animate-float"
        style={{ animationDelay: "0s", animationDuration: "8s" }}
      />
      <div
        className="absolute top-40 right-20 w-8 h-8 bg-primary/10 rounded-full animate-float"
        style={{ animationDelay: "1s", animationDuration: "6s" }}
      />
      <div
        className="absolute bottom-32 left-1/4 w-12 h-12 border-2 border-zoony-gold/20 rounded-full animate-float"
        style={{ animationDelay: "2s", animationDuration: "7s" }}
      />
      <div
        className="absolute top-1/3 right-1/4 w-20 h-20 border border-primary/10 rounded-lg animate-float"
        style={{ animationDelay: "0.5s", animationDuration: "9s" }}
      />
      <div
        className="absolute bottom-20 right-10 w-6 h-6 bg-zoony-gold/10 rotate-45 animate-float"
        style={{ animationDelay: "3s", animationDuration: "5s" }}
      />
      <div
        className="absolute top-1/2 left-10 w-4 h-4 bg-primary/20 rounded-full animate-float"
        style={{ animationDelay: "1.5s", animationDuration: "8s" }}
      />
      
      {/* Connecting lines */}
      <svg className="absolute inset-0 w-full h-full opacity-10">
        <line x1="10%" y1="20%" x2="30%" y2="40%" stroke="currentColor" strokeWidth="0.5" className="text-primary" />
        <line x1="70%" y1="15%" x2="85%" y2="35%" stroke="currentColor" strokeWidth="0.5" className="text-primary" />
        <line x1="20%" y1="70%" x2="40%" y2="85%" stroke="currentColor" strokeWidth="0.5" className="text-primary" />
      </svg>
    </div>
  );
};

export default FloatingShapes;
