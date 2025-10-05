import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import { Mail, Sparkles } from "lucide-react";

export const EmailSignup = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const { t } = useLanguage();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({
      title: t.signup.success,
      description: t.signup.successDescription,
    });
    
    setEmail("");
    setIsSubmitting(false);
  };

  return (
    <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-8 max-w-md mx-auto shadow-ethereal">
      <div className="text-center mb-6">
        <div className="flex justify-center mb-4">
          <div className="p-3 rounded-full bg-mystical animate-glow">
            <Mail className="w-6 h-6 text-foreground" />
          </div>
        </div>
        <h3 className="text-xl font-playfair font-semibold mb-2">{t.signup.title}</h3>
        <p className="text-muted-foreground text-sm">
          {t.signup.description}
        </p>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <Input
            type="email"
            placeholder={t.signup.placeholder}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-input/50 border-border/50 focus:border-cosmic-purple transition-colors"
            required
          />
        </div>
        
        <Button 
          type="submit" 
          variant="mystical"
          size="lg"
          className="w-full group"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-foreground/30 border-t-foreground rounded-full animate-spin" />
              {t.signup.submitting}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
              {t.signup.button}
            </div>
          )}
        </Button>
      </form>
    </div>
  );
};