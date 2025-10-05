import { Dialog, DialogContent } from "@/components/ui/dialog";
import type { TarotCard } from "@/lib/tarot-cards";
import { X } from "lucide-react";

interface CardLightboxProps {
  card: TarotCard | null;
  isOpen: boolean;
  onClose: () => void;
}

export const CardLightbox = ({ card, isOpen, onClose }: CardLightboxProps) => {
  if (!card) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl p-0 bg-transparent border-none shadow-none">
        <div className="relative bg-card/95 backdrop-blur-sm rounded-2xl border border-border/30 py-10 px-6">
          {/* Card content */}
          <div className="flex flex-col items-center space-y-6">
            {/* Large card image */}
            <div className="relative">
              <img
                src={card.image}
                alt={card.name}
                className="w-64 h-96 md:w-80 md:h-[480px] object-cover rounded-2xl shadow-cosmic"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent rounded-2xl" />
            </div>
            
            {/* Card details */}
            <div className="text-center max-w-lg space-y-4">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-cosmic-purple to-ethereal-blue rounded-full mb-2">
                <span className="text-white font-bold text-lg">{card.number}</span>
              </div>
              
              <h2 className="font-playfair text-2xl md:text-3xl font-bold text-foreground">
                {card.name}
              </h2>
              
              <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                {card.description}
              </p>
            </div>
          </div>
          
          {/* Mystical decorative elements */}
          <div className="absolute top-8 left-8 w-2 h-2 bg-mystical-gold rounded-full animate-glow opacity-60" />
          <div className="absolute bottom-8 right-8 w-1 h-1 bg-ethereal-blue rounded-full animate-float opacity-40" />
          <div className="absolute top-1/2 left-4 w-1 h-1 bg-cosmic-purple rounded-full animate-glow animation-delay-1000 opacity-70" />
        </div>
      </DialogContent>
    </Dialog>
  );
};
