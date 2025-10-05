import { useState, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

// Import English images
import slider1En from "@/assets/hero/en/slider1.jpg";
import slider2En from "@/assets/hero/en/slider2.jpg";
import slider3En from "@/assets/hero/en/slider3.jpg";

// Import Portuguese images
import slider1Pt from "@/assets/hero/pt/slider1.jpg";
import slider2Pt from "@/assets/hero/pt/slider2.jpg";
import slider3Pt from "@/assets/hero/pt/slider3.jpg";
import slider4Pt from "@/assets/hero/pt/slider4.jpg";
import slider5Pt from "@/assets/hero/pt/slider5.jpg";

const heroImages = {
  en: [slider1En, slider2En, slider3En],
  pt: [slider1Pt, slider2Pt, slider3Pt, slider4Pt, slider5Pt],
  es: [slider1En, slider2En, slider3En], // Use English images for Spanish
};

export const HeroSlider = () => {
  const { language } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  const images = heroImages[language] || heroImages.en;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [images.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="relative w-full max-w-5xl mx-auto rounded-2xl overflow-hidden">
      {/* Images Container */}
      <div className="relative w-full">
        {images.map((image, index) => (
          <div
            key={index}
            className={`transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100" : "opacity-0 absolute inset-0"
            }`}
          >
            <img
              src={image}
              alt={`Hero slide ${index + 1}`}
              className="w-full h-auto object-contain rounded-2xl"
            />
            <div className="absolute inset-0 bg-black/5 rounded-2xl" />
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <Button
        variant="ghost"
        size="icon"
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm border border-white/20 z-10"
      >
        <ChevronLeft className="w-6 h-6" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm border border-white/20 z-10"
      >
        <ChevronRight className="w-6 h-6" />
      </Button>

      {/* Dots Indicator */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? "bg-white scale-110"
                : "bg-white/50 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </div>
  );
};