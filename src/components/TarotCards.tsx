import { useState, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { getRandomCards } from "@/lib/tarot-cards";
import type { TarotCard } from "@/lib/tarot-cards";
import { CardLightbox } from "@/components/CardLightbox";
import cardBack from "@/assets/card-back.png";

interface TarotCardsProps {
  onCardReveal?: (index: number, card: TarotCard, isRevealed: boolean) => void;
}

export const TarotCards = ({ onCardReveal }: TarotCardsProps) => {
  const { language } = useLanguage();
  const [selectedCards, setSelectedCards] = useState<TarotCard[]>([]);
  const [revealedCards, setRevealedCards] = useState<boolean[]>([false, false, false]);
  const [flippingCards, setFlippingCards] = useState<boolean[]>([false, false, false]);
  const [lightboxCard, setLightboxCard] = useState<TarotCard | null>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Load 3 random cards on mount or language change
  useEffect(() => {
    const cards = getRandomCards(3, language);
    setSelectedCards(cards);
    setRevealedCards([false, false, false]);
    setFlippingCards([false, false, false]);
  }, [language]);

  // Determine which card is currently clickable
  const getClickableCardIndex = (): number => {
    if (!revealedCards[0]) return 0; // Left card first
    if (!revealedCards[1]) return 1; // Then center card
    if (!revealedCards[2]) return 2; // Finally right card
    return -1; // All revealed
  };

  const clickableIndex = getClickableCardIndex();
  const allCardsRevealed = revealedCards.every(revealed => revealed);

  const handleCardClick = (index: number) => {
    // If all cards are revealed, open lightbox instead
    if (allCardsRevealed) {
      setLightboxCard(selectedCards[index]);
      setIsLightboxOpen(true);
      return;
    }
    
    // Only allow clicking the currently clickable card
    if (index !== clickableIndex) return;
    
    console.log("Card clicked:", index, "Current clickable:", clickableIndex);
    
    // Start flip animation
    setFlippingCards(prev => {
      const newFlipping = [...prev];
      newFlipping[index] = true;
      return newFlipping;
    });
    
    // After animation duration, reveal the card
    setTimeout(() => {
      setRevealedCards(prev => {
        const newRevealed = [...prev];
        newRevealed[index] = true;
        console.log("Card", index, "revealed");
        
        // Notify parent component about the revealed card
        if (onCardReveal && selectedCards[index]) {
          onCardReveal(index, selectedCards[index], true);
        }
        
        return newRevealed;
      });
      
      // Stop flip animation
      setFlippingCards(prev => {
        const newFlipping = [...prev];
        newFlipping[index] = false;
        return newFlipping;
      });
    }, 800); // Match animation duration
  };

  if (selectedCards.length === 0) {
    return <div className="h-80 mb-16 flex items-center justify-center">Loading cards...</div>;
  }

  return (
    <div className="grid grid-cols-3 gap-4 md:gap-8 items-start justify-items-center min-h-80 py-8 mb-16 w-full max-w-4xl mx-auto px-4">
      {/* Left Card */}
      <div className="justify-self-end">
        <div 
          className={`no-pulse transition-transform duration-300 perspective-1000 ${
            clickableIndex === 0 
              ? 'cursor-pointer hover:scale-105' 
              : revealedCards[0] 
                ? allCardsRevealed 
                  ? 'cursor-pointer hover:scale-105' 
                  : 'cursor-default'
                : 'cursor-not-allowed opacity-60'
          }`}
          onClick={() => handleCardClick(0)}
        >
          <div 
            className={`relative w-36 h-56 md:w-40 md:h-64 transform-style-preserve-3d ${
              clickableIndex === 0 ? 'animate-wobble' : ''
            } ${flippingCards[0] ? 'animate-card-flip' : ''}`}
            style={{
              transform: revealedCards[0] && !flippingCards[0] ? 'rotateY(180deg)' : 'rotateY(0deg)'
            }}
          >
            {/* Card Back */}
            <div className="absolute inset-0 backface-hidden">
              <img 
                src={cardBack}
                alt="Card back"
                className="w-full h-full rounded-2xl shadow-lg object-cover"
              />
            </div>
            
            {/* Card Front */}
            <div className="absolute inset-0 backface-hidden rotate-y-180">
              <img 
                src={selectedCards[0]?.image}
                alt={selectedCards[0]?.name}
                className="w-full h-full rounded-2xl shadow-lg object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Center Card */}
      <div className="justify-self-center flex flex-col items-center">
        <div 
          className={`no-pulse transition-transform duration-300 perspective-1000 ${
            clickableIndex === 1 
              ? 'cursor-pointer hover:scale-105' 
              : revealedCards[1] 
                ? allCardsRevealed 
                  ? 'cursor-pointer hover:scale-105' 
                  : 'cursor-default'
                : 'cursor-not-allowed opacity-60'
          }`}
          onClick={() => handleCardClick(1)}
        >
          <div 
            className={`relative w-36 h-56 md:w-40 md:h-64 transform-style-preserve-3d ${
              clickableIndex === 1 ? 'animate-wobble' : ''
            } ${flippingCards[1] ? 'animate-card-flip' : ''}`}
            style={{
              transform: revealedCards[1] && !flippingCards[1] ? 'rotateY(180deg)' : 'rotateY(0deg)'
            }}
          >
            {/* Card Back */}
            <div className="absolute inset-0 backface-hidden">
              <img 
                src={cardBack}
                alt="Card back"
                className="w-full h-full rounded-2xl shadow-lg object-contain"
              />
            </div>
            
            {/* Card Front */}
            <div className="absolute inset-0 backface-hidden rotate-y-180">
              <img 
                src={selectedCards[1]?.image}
                alt={selectedCards[1]?.name}
                className="w-full h-full rounded-2xl shadow-lg object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Right Card */}
      <div className="justify-self-start">
        <div 
          className={`no-pulse transition-transform duration-300 perspective-1000 ${
            clickableIndex === 2 
              ? 'cursor-pointer hover:scale-105' 
              : revealedCards[2] 
                ? allCardsRevealed 
                  ? 'cursor-pointer hover:scale-105' 
                  : 'cursor-default'
                : 'cursor-not-allowed opacity-60'
          }`}
          onClick={() => handleCardClick(2)}
        >
          <div 
            className={`relative w-36 h-56 md:w-40 md:h-64 transform-style-preserve-3d ${
              clickableIndex === 2 ? 'animate-wobble' : ''
            } ${flippingCards[2] ? 'animate-card-flip' : ''}`}
            style={{
              transform: revealedCards[2] && !flippingCards[2] ? 'rotateY(180deg)' : 'rotateY(0deg)'
            }}
          >
            {/* Card Back */}
            <div className="absolute inset-0 backface-hidden">
              <img 
                src={cardBack}
                alt="Card back"
                className="w-full h-full rounded-2xl shadow-lg object-cover"
              />
            </div>
            
            {/* Card Front */}
            <div className="absolute inset-0 backface-hidden rotate-y-180">
              <img 
                src={selectedCards[2]?.image}
                alt={selectedCards[2]?.name}
                className="w-full h-full rounded-2xl shadow-lg object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Floating mystical elements */}
      <div className="absolute top-4 left-1/4 w-1 h-1 bg-mystical-gold rounded-full animate-glow opacity-60" />
      <div className="absolute bottom-8 right-1/4 w-2 h-2 bg-ethereal-blue rounded-full animate-float animation-delay-1000 opacity-40" />
      <div className="absolute top-12 right-1/3 w-1 h-1 bg-cosmic-purple rounded-full animate-glow animation-delay-2000 opacity-70" />
      
      {/* Card Lightbox */}
      <CardLightbox
        card={lightboxCard}
        isOpen={isLightboxOpen}
        onClose={() => {
          setIsLightboxOpen(false);
          setLightboxCard(null);
        }}
      />
    </div>
  );
};
