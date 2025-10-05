
import { useState } from "react";
import { Link } from "react-router-dom";
import { CosmicBackground } from "@/components/CosmicBackground";
import { EmailSignup } from "@/components/EmailSignup";
import { HeroSlider } from "@/components/HeroSlider";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { TarotCards } from "@/components/TarotCards";
// import { UserProfile } from "@/components/UserProfile";
import { useLanguage } from "@/contexts/LanguageContext";
import type { TarotCard } from "@/lib/tarot-cards";
import { Button } from "@/components/ui/button";
import { Sparkles, Star, Moon, LogIn } from "lucide-react";

const Index = () => {
  const { t } = useLanguage();
  // const { user, loading } = useAuth();
  const [revealedCards, setRevealedCards] = useState<{ [key: number]: TarotCard }>({});
  
  const handleCardReveal = (index: number, card: TarotCard, isRevealed: boolean) => {
    if (isRevealed) {
      setRevealedCards(prev => ({ ...prev, [index]: card }));
    }
  };
  
  const hasAnyCardRevealed = Object.keys(revealedCards).length > 0;
  return (
    <div className="min-h-screen relative overflow-hidden">
      <CosmicBackground />
      
      {/* Header */}
      <header className="relative z-10 pt-8 pb-4">
        <nav className="container mx-auto px-6">
          <div className="flex justify-between items-center">
            <div className="relative">
              <h1 className="text-2xl md:text-3xl font-light">
                <span className="font-serif italic text-transparent bg-gradient-to-r from-cosmic-purple via-ethereal-blue to-cosmic-purple bg-clip-text">
                  Something
                </span>
                <span className="font-light text-celestial-silver"> </span>
                <span className="font-serif italic text-transparent bg-gradient-to-r from-ethereal-blue via-cosmic-purple to-ethereal-blue bg-clip-text">
                  More
                </span>
              </h1>
              <div className="absolute -bottom-1 left-0 w-full h-px bg-gradient-to-r from-transparent via-cosmic-purple/40 to-transparent"></div>
            </div>
            <div className="flex items-center gap-4">
              <LanguageSwitcher />
              {/* {loading ? ( */}
              {/*   <div className="w-10 h-10 flex items-center justify-center"> */}
              {/*     <div className="animate-spin rounded-full h-4 w-4 border-2 border-cosmic-purple border-t-transparent"></div> */}
              {/*   </div> */}
              {/* ) : user ? ( */}
              {/*   <UserProfile /> */}
              {/* ) : ( */}
              {/*   <Link to="/auth"> */}
              {/*     <Button variant="outline" size="sm" className="border-cosmic-purple/30 hover:border-cosmic-purple/60"> */}
              {/*       <LogIn className="w-4 h-4 mr-2" /> */}
              {/*       Sign In */}
              {/*     </Button> */}
              {/*   </Link> */}
              {/* )} */}
            </div>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="relative z-10 container mx-auto px-6 py-16">
        <div className="max-w-4xl mx-auto text-center">
          
          {/* Hero Slider */}
          <div className="mb-16 animate-fade-in">
            <HeroSlider />
          </div>

          {/* Instructions */}
          <div className="mb-16 max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-6 md:gap-8 justify-center">
              <div className="text-center p-6 bg-card/20 backdrop-blur-sm rounded-xl border border-border/20 flex-1 max-w-sm mx-auto md:mx-0">
                <div className="w-12 h-12 bg-gradient-to-br from-cosmic-purple to-ethereal-blue rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-lg">
                    {!hasAnyCardRevealed ? '1' : (revealedCards[0]?.number || '')}
                  </span>
                </div>
                {hasAnyCardRevealed && revealedCards[0] ? (
                  <div className="animate-fade-in">
                    <h3 className="font-playfair text-lg font-semibold mb-2">{revealedCards[0].name}</h3>
                    <p className="text-muted-foreground text-sm">{revealedCards[0].description}</p>
                  </div>
                ) : !hasAnyCardRevealed ? (
                  <h3 className="font-playfair text-lg font-semibold mb-2">{t.instructions.step1}</h3>
                ) : null}
              </div>
              
              <div className="text-center p-6 bg-card/20 backdrop-blur-sm rounded-xl border border-border/20 flex-1 max-w-sm mx-auto md:mx-0">
                <div className="w-12 h-12 bg-gradient-to-br from-ethereal-blue to-mystical-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-lg">
                    {!hasAnyCardRevealed ? '2' : (revealedCards[1]?.number || '')}
                  </span>
                </div>
                {hasAnyCardRevealed && revealedCards[1] ? (
                  <div className="animate-fade-in">
                    <h3 className="font-playfair text-lg font-semibold mb-2">{revealedCards[1].name}</h3>
                    <p className="text-muted-foreground text-sm">{revealedCards[1].description}</p>
                  </div>
                ) : !hasAnyCardRevealed ? (
                  <h3 className="font-playfair text-lg font-semibold mb-2">{t.instructions.step2}</h3>
                ) : null}
              </div>
              
              <div className="text-center p-6 bg-card/20 backdrop-blur-sm rounded-xl border border-border/20 flex-1 max-w-sm mx-auto md:mx-0">
                <div className="w-12 h-12 bg-gradient-to-br from-mystical-gold to-cosmic-purple rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-lg">
                    {!hasAnyCardRevealed ? '3' : (revealedCards[2]?.number || '')}
                  </span>
                </div>
                {hasAnyCardRevealed && revealedCards[2] ? (
                  <div className="animate-fade-in">
                    <h3 className="font-playfair text-lg font-semibold mb-2">{revealedCards[2].name}</h3>
                    <p className="text-muted-foreground text-sm">{revealedCards[2].description}</p>
                  </div>
                ) : !hasAnyCardRevealed ? (
                  <h3 className="font-playfair text-lg font-semibold mb-2">{t.instructions.step3}</h3>
                ) : null}
              </div>
            </div>
          </div>

          {/* Cards Preview */}
          <TarotCards onCardReveal={handleCardReveal} />

          {/* Features */}
          {/* <div className="mb-16 grid md:grid-cols-3 gap-8 max-w-3xl mx-auto"> */}
          {/*   <div className="text-center p-6 bg-card/30 backdrop-blur-sm rounded-xl border border-border/30"> */}
          {/*     <Sparkles className="w-8 h-8 text-cosmic-purple mx-auto mb-4 animate-glow" /> */}
          {/*     <h3 className="font-playfair font-semibold text-lg mb-2">{t.features.handcrafted.title}</h3> */}
          {/*     <p className="text-muted-foreground text-sm"> */}
          {/*       {t.features.handcrafted.description} */}
          {/*     </p> */}
          {/*   </div> */}
          {/**/}
          {/*   <div className="text-center p-6 bg-card/30 backdrop-blur-sm rounded-xl border border-border/30"> */}
          {/*     <Moon className="w-8 h-8 text-ethereal-blue mx-auto mb-4 animate-float" /> */}
          {/*     <h3 className="font-playfair font-semibold text-lg mb-2">{t.features.intuitive.title}</h3> */}
          {/*     <p className="text-muted-foreground text-sm"> */}
          {/*       {t.features.intuitive.description} */}
          {/*     </p> */}
          {/*   </div> */}
          {/**/}
          {/*   <div className="text-center p-6 bg-card/30 backdrop-blur-sm rounded-xl border border-border/30"> */}
          {/*     <Star className="w-8 h-8 text-mystical-gold mx-auto mb-4 animate-glow" /> */}
          {/*     <h3 className="font-playfair font-semibold text-lg mb-2">{t.features.cosmic.title}</h3> */}
          {/*     <p className="text-muted-foreground text-sm"> */}
          {/*       {t.features.cosmic.description} */}
          {/*     </p> */}
          {/*   </div> */}
          {/* </div> */}

          {/* Email Signup */}
          {/* <EmailSignup /> */}

          {/* Footer Quote */}
          <div className="mt-16 text-center">
            <blockquote className="font-playfair italic text-lg text-celestial-silver max-w-2xl mx-auto leading-relaxed">
              "{t.quote}"
            </blockquote>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;

