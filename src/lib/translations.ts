export const translations = {
  en: {
    brand: "Something More",
    hero: {
      title: "Something Mystical",
      subtitle: "is Coming",
      description: "Handcrafted tarot readings that unveil the mysteries of your cosmic journey"
    },
    features: {
      handcrafted: {
        title: "Handcrafted Cards",
        description: "Artistically designed tarot cards infused with cosmic energy"
      },
      intuitive: {
        title: "Intuitive Readings", 
        description: "Deep, personalized insights guided by ancient wisdom"
      },
      cosmic: {
        title: "Cosmic Guidance",
        description: "Align with the universe and discover your true path"
      }
    },
    signup: {
      title: "Join the Cosmic Journey",
      description: "Be the first to experience our handcrafted tarot readings",
      placeholder: "your@email.com",
      button: "Notify Me",
      submitting: "Joining...",
      success: "Welcome to the cosmic journey! ✨",
      successDescription: "You'll be the first to know when we launch our mystical readings."
    },
    instructions: {
      step1: "Quiet Your Mind",
      step2: "Ask for Guidance and Understanding", 
      step3: "Click the Card"
    },
    quote: "I arrange all parts of BEING in the same direction, and I follow them towards... something +",
    imageAlts: {
      tarotCards: "Mystical tarot cards with cosmic designs"
    }
  },
  pt: {
    brand: "Something More",
    hero: {
      title: "Algo Místico",
      subtitle: "está a Chegar",
      description: "Leituras de tarot artesanais que revelam os mistérios da sua jornada cósmica"
    },
    features: {
      handcrafted: {
        title: "Cartas Artesanais",
        description: "Cartas de tarot artisticamente desenhadas infundidas com energia cósmica"
      },
      intuitive: {
        title: "Leituras Intuitivas",
        description: "Insights profundos e personalizados guiados pela sabedoria ancestral"
      },
      cosmic: {
        title: "Orientação Cósmica", 
        description: "Alinhe-se com o universo e descubra o seu verdadeiro caminho"
      }
    },
    signup: {
      title: "Junte-se à Jornada Cósmica",
      description: "Seja o primeiro a experienciar as nossas leituras de tarot artesanais",
      placeholder: "oseu@email.com",
      button: "Notificar-me",
      submitting: "A juntar...",
      success: "Bem-vindo à jornada cósmica! ✨", 
      successDescription: "Será o primeiro a saber quando lançarmos as nossas leituras místicas."
    },
    instructions: {
      step1: "Silencie a sua Mente",
      step2: "Peça Orientação e Compreensão",
      step3: "Clique na carta"
    },
    quote: "Organizo todas as partes do SER na mesma direção, e sigo-as em direção a... algo +",
    imageAlts: {
      tarotCards: "Cartas de tarot místicas com designs cósmicos"
    }
  },
  es: {
    brand: "Something More",
    hero: {
      title: "Algo Místico",
      subtitle: "se Acerca",
      description: "Lecturas de tarot artesanales que desvelan los misterios de tu viaje cósmico"
    },
    features: {
      handcrafted: {
        title: "Cartas Artesanales",
        description: "Cartas de tarot diseñadas artísticamente e infundidas con energía cósmica"
      },
      intuitive: {
        title: "Lecturas Intuitivas",
        description: "Perspectivas profundas y personalizadas guiadas por la sabiduría ancestral"
      },
      cosmic: {
        title: "Guía Cósmica",
        description: "Alinéate con el universo y descubre tu verdadero camino"
      }
    },
    signup: {
      title: "Únete al Viaje Cósmico",
      description: "Sé el primero en experimentar nuestras lecturas de tarot artesanales",
      placeholder: "tu@email.com",
      button: "Notificarme",
      submitting: "Uniéndose...",
      success: "¡Bienvenido al viaje cósmico! ✨",
      successDescription: "Serás el primero en saber cuando lancemos nuestras lecturas místicas."
    },
    instructions: {
      step1: "Calma tu Mente",
      step2: "Pide Orientación y Comprensión",
      step3: "Haz Clic en la Carta"
    },
    quote: "Organizo todas las partes del SER en la misma dirección, y las sigo hacia... algo +",
    imageAlts: {
      tarotCards: "Cartas de tarot místicas con diseños cósmicos"
    }
  }
};

export type Language = keyof typeof translations;
export type TranslationKey = keyof typeof translations.en;
