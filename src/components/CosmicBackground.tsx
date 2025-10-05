import cosmicBg from "@/assets/cosmic-background.jpg";

export const CosmicBackground = () => {
  return (
    <div className="fixed inset-0 -z-10">
      {/* Main cosmic background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${cosmicBg})`,
        }}
      />
      
      {/* Overlay gradients for depth */}
      <div className="absolute inset-0 bg-ethereal opacity-80" />
      <div className="absolute inset-0 bg-mystical opacity-60" />
      
      {/* Floating cosmic elements */}
      <div className="absolute top-20 left-20 w-2 h-2 bg-mystical-gold rounded-full animate-float opacity-60" />
      <div className="absolute top-40 right-32 w-1 h-1 bg-ethereal-blue rounded-full animate-float animation-delay-1000 opacity-80" />
      <div className="absolute bottom-32 left-16 w-3 h-3 bg-cosmic-purple rounded-full animate-float animation-delay-2000 opacity-40" />
      <div className="absolute bottom-20 right-20 w-1 h-1 bg-celestial-silver rounded-full animate-float animation-delay-3000 opacity-70" />
      
      {/* Subtle shimmer effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-mystical-gold/5 to-transparent animate-shimmer" />
    </div>
  );
};