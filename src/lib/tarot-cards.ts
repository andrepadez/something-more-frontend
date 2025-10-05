// Import all card images as ES6 modules for proper Vite handling
import card1Pt from "@/assets/cards/pt/1_pt.jpg";
import card2Pt from "@/assets/cards/pt/2_pt.jpg";
import card3Pt from "@/assets/cards/pt/3_pt.jpg";
import card4Pt from "@/assets/cards/pt/4_pt.jpg";
import card5Pt from "@/assets/cards/pt/5_pt.jpg";
import card6Pt from "@/assets/cards/pt/6_pt.jpg";
import card7Pt from "@/assets/cards/pt/7_pt.jpg";
import card8Pt from "@/assets/cards/pt/8_pt.jpg";
import card9Pt from "@/assets/cards/pt/9_pt.jpg";
import card10Pt from "@/assets/cards/pt/10_pt.jpg";
import card11Pt from "@/assets/cards/pt/11_pt.jpg";
import card12Pt from "@/assets/cards/pt/12_pt.jpg";
import card13Pt from "@/assets/cards/pt/13_pt.jpg";
import card14Pt from "@/assets/cards/pt/14_pt.jpg";
import card15Pt from "@/assets/cards/pt/15_pt.jpg";
import card16Pt from "@/assets/cards/pt/16_pt.jpg";
import card17Pt from "@/assets/cards/pt/17_pt.jpg";
import card18Pt from "@/assets/cards/pt/18_pt.jpg";
import card19Pt from "@/assets/cards/pt/19_pt.jpg";
import card20Pt from "@/assets/cards/pt/20_pt.jpg";
import card21Pt from "@/assets/cards/pt/21_pt.jpg";
import card22Pt from "@/assets/cards/pt/22_pt.jpg";
import card23Pt from "@/assets/cards/pt/23_pt.jpg";
import card24Pt from "@/assets/cards/pt/24_pt.jpg";
import card25Pt from "@/assets/cards/pt/25_pt.jpg";
import card26Pt from "@/assets/cards/pt/26_pt.jpg";
import card27Pt from "@/assets/cards/pt/27_pt.jpg";
import card28Pt from "@/assets/cards/pt/28_pt.jpg";
import card29Pt from "@/assets/cards/pt/29_pt.jpg";
import card30Pt from "@/assets/cards/pt/30_pt.jpg";
import card31Pt from "@/assets/cards/pt/31_pt.jpg";
import card32Pt from "@/assets/cards/pt/32_pt.jpg";
import card33Pt from "@/assets/cards/pt/33_pt.jpg";
import card34Pt from "@/assets/cards/pt/34_pt.jpg";
import card35Pt from "@/assets/cards/pt/35_pt.jpg";
import card36Pt from "@/assets/cards/pt/36_pt.jpg";
import card37Pt from "@/assets/cards/pt/37_pt.jpg";
import card38Pt from "@/assets/cards/pt/38_pt.jpg";
import card39Pt from "@/assets/cards/pt/39_pt.jpg";
import card40Pt from "@/assets/cards/pt/40_pt.jpg";
import card41Pt from "@/assets/cards/pt/41_pt.jpg";
import card42Pt from "@/assets/cards/pt/42_pt.jpg";
import card43Pt from "@/assets/cards/pt/43_pt.jpg";
import card44Pt from "@/assets/cards/pt/44_pt.jpg";
import card45Pt from "@/assets/cards/pt/45_pt.jpg";
import card46Pt from "@/assets/cards/pt/46_pt.jpg";

import card1En from "@/assets/cards/en/1_en.jpg";
import card2En from "@/assets/cards/en/2_en.jpg";
import card3En from "@/assets/cards/en/3_en.jpg";
import card4En from "@/assets/cards/en/4_en.jpg";
import card5En from "@/assets/cards/en/5_en.jpg";
import card6En from "@/assets/cards/en/6_en.jpg";
import card7En from "@/assets/cards/en/7_en.jpg";
import card8En from "@/assets/cards/en/8_en.jpg";
import card9En from "@/assets/cards/en/9_en.jpg";
import card10En from "@/assets/cards/en/10_en.jpg";
import card11En from "@/assets/cards/en/11_en.jpg";
import card12En from "@/assets/cards/en/12_en.jpg";
import card13En from "@/assets/cards/en/13_en.jpg";
import card14En from "@/assets/cards/en/14_en.jpg";
import card15En from "@/assets/cards/en/15_en.jpg";
import card16En from "@/assets/cards/en/16_en.jpg";
import card17En from "@/assets/cards/en/17_en.jpg";
import card18En from "@/assets/cards/en/18_en.jpg";
import card19En from "@/assets/cards/en/19_en.jpg";
import card20En from "@/assets/cards/en/20_en.jpg";
import card21En from "@/assets/cards/en/21_en.jpg";
import card22En from "@/assets/cards/en/22_en.jpg";
import card23En from "@/assets/cards/en/23_en.jpg";
import card24En from "@/assets/cards/en/24_en.jpg";
import card25En from "@/assets/cards/en/25_en.jpg";
import card26En from "@/assets/cards/en/26_en.jpg";
import card27En from "@/assets/cards/en/27_en.jpg";
import card28En from "@/assets/cards/en/28_en.jpg";
import card29En from "@/assets/cards/en/29_en.jpg";
import card30En from "@/assets/cards/en/30_en.jpg";
import card31En from "@/assets/cards/en/31_en.jpg";
import card32En from "@/assets/cards/en/32_en.jpg";
import card33En from "@/assets/cards/en/33_en.jpg";
import card34En from "@/assets/cards/en/34_en.jpg";
import card35En from "@/assets/cards/en/35_en.jpg";
import card36En from "@/assets/cards/en/36_en.jpg";
import card37En from "@/assets/cards/en/37_en.jpg";
import card38En from "@/assets/cards/en/38_en.jpg";
import card39En from "@/assets/cards/en/39_en.jpg";
import card40En from "@/assets/cards/en/40_en.jpg";
import card41En from "@/assets/cards/en/41_en.jpg";
import card42En from "@/assets/cards/en/42_en.jpg";
import card43En from "@/assets/cards/en/43_en.jpg";
import card44En from "@/assets/cards/en/44_en.jpg";
import card45En from "@/assets/cards/en/45_en.jpg";
import card46En from "@/assets/cards/en/46_en.jpg";

import type { Language } from "@/lib/translations";

export interface TarotCard {
  id: string;
  number: number;
  name: string;
  image: string;
  description: string;
}

export interface TarotCardData {
  cards: {
    [key in Language]: TarotCard[];
  };
  metadata: {
    version: string;
    totalCards: number;
    languages: Language[];
    cardBack: string;
  };
}

export const tarotCards: TarotCardData = {
  cards: {
    pt: [
      {
        id: "portal_interno",
        number: 1,
        name: "Portal Interno",
        image: card1Pt,
        description: "Aceitar as Ilusões é essencial para aceitar a realidade. Da lama tenho o barro, do barro crio a forma. Moldo a minha vida com as minhas mãos. Transformo os meus Dons na minha conexão e Materializo as minhas Bençãos. Acedo a toda a Abundância, a partir de um lugar dentro de Mim."
      },
      {
        id: "fogo_divino",
        number: 2,
        name: "Fogo Divino",
        image: card2Pt,
        description: "Eu sou o fogo que faz girar a roda da Fortuna que é a minha vida e reinvento a minha existência a todo o instante. Celebro esta Magia em Conexão e com Alegria. Aceito Totalmente a minha Natureza."
      },
      {
        id: "crianca_interior",
        number: 3,
        name: "Criança Artista Interior",
        image: card3Pt,
        description: "Aprendo a Co-criar com o Universo, ele conhece a minha essência e apoia a minha Expressão. Deixo-me Inspirar pela Natureza das coisas e das pessoas, vendo sempre Beleza em Todo o lado."
      },
      {
        id: "para_la_do_veu",
        number: 4,
        name: "Para lá do Véu",
        image: card4Pt,
        description: "A cada instante recebo a informação necessária para o momento seguinte. Deixo cair o Véu da Ilusão do tempo e recebo este momento Presente. Recebo o Sagrado e guardo-o no meu ADN."
      },
      {
        id: "redimensionar",
        number: 5,
        name: "Redimensionar",
        image: card5Pt,
        description: "Rasgar com o manto espesso das expectativas permite-me abrir um portal directo, a uma manifestação mais profunda do Ser. Há medida que descubro Coisas Novas dentro de mim, Novas Coisas fora de mim vêm ter comigo."
      },
      {
        id: "perola_preciosa",
        number: 6,
        name: "Pérola Preciosa",
        image: card6Pt,
        description: "Se o Chão fosse o Céu, e o Céu fosse o chão...nada mudaria para Ti. No Centro permaneceria a tua pérola mais Preciosa. Tu tens a capacidade de descobrir as Pérolas Escondidas nos corações à tua volta."
      },
      {
        id: "raiva",
        number: 7,
        name: "Raiva",
        image: card7Pt,
        description: "A Raiva é um Alerta para o tamanho da tua Insatisfação, que te leva de volta ao caminho. A Raiva é um grito, uma Súplica...mostra te os limites. Deve ser motivo de Reflexão."
      },
      {
        id: "intencao_clara",
        number: 8,
        name: "Intenção Clara",
        image: card8Pt,
        description: "Sê Clara na tua expressão verbal para contigo e com o Outro. Sê Clara na tua Entrega para com o teu Propósito. Sê Claramente tua Amiga em todas as tuas Escolhas."
      },
      {
        id: "equilibrio_harmonia",
        number: 9,
        name: "Equilíbrio & Harmonia",
        image: card9Pt,
        description: "Enquanto o universo repõe o equilíbrio, descansa no Lugar mais dentro de Ti. Assim como o universo não espera que faças o Seu papel, o teu objectivo é apenas Ser feliz."
      },
      {
        id: "luz_amor",
        number: 10,
        name: "Luz e Amor",
        image: card10Pt,
        description: "Um Coração que não Exige explicações, já se Encontrou com a Luz. A Ti que conheces o Amor Incondicional, não te dou palavras, mas afecto. Porque sei que lês nas linhas do meu Silêncio."
      },
      {
        id: "canal",
        number: 11,
        name: "Canal",
        image: card11Pt,
        description: "Abro o meu canal e Comunico com o meu Ser Divino. Eu sou a mensageira do Divino. Comunico com Assertividade e Confiança as mensagens que recebo."
      },
      {
        id: "co_criar",
        number: 12,
        name: "Co-Criar",
        image: card12Pt,
        description: "Liberto as minhas Emoções dando lhes Forma. Organizo o meu mental na medida em que me relaciono com as Formas que Cocrio com o Universo. Tenho a minha Libertação nas minhas mãos e com Isso faço Maravilhas!"
      },
      {
        id: "niveis_consciencia",
        number: 13,
        name: "Níveis de Consciência",
        image: card13Pt,
        description: "Do primeiro ponto de Luz, até à claridade total. Nenhuma estrutura será capaz de fazer sombra a um Sol que vem de dentro. Atravesso os vários níveis de consciência, furo os dogmas e os medos e Transformo estruturas."
      },
      {
        id: "organizacao_instinto",
        number: 14,
        name: "Organização do Instinto",
        image: card14Pt,
        description: "Deixo-me invadir pela energia da terra, e limpo toda a minha Essência com um raio de Luz verde. Na minha Casa guardo apenas o que me é essencial à Alma. A minha Casa é o meu corpo."
      },
      {
        id: "trazer_ceu_terra",
        number: 15,
        name: "Trazer o Céu à Terra",
        image: card15Pt,
        description: "Ilumino o céu para que possas ler claramente nas linhas para lá da escuridão. O Céu fala Contigo na linguagem dos Astros. Assim tu fales com os outros o idioma do Céu."
      },
      {
        id: "biblioteca_sonhos",
        number: 16,
        name: "Biblioteca de Sonhos",
        image: card16Pt,
        description: "Estou em primeiro, ao serviço da minha Alma. Quando Estou inteiro inspiro os Outros a fazer os seus Caminhos. Não existe diferença entre Sonho e Realidade, quando já vivo o que Sou."
      },
      {
        id: "ancestrais",
        number: 17,
        name: "Ancestrais",
        image: card17Pt,
        description: "Desde há muitas vidas, que honro a minha tribo através da minha própria transformação. A Conquista pessoal é a conquista da tribo. Essas conquistas fazem parte do meu ADN e do ADN dos meus descendentes."
      },
      {
        id: "entregar_terra",
        number: 18,
        name: "Entregar à Terra",
        image: card18Pt,
        description: "Deixa cair por Terra tudo aquilo que já não tem uso senão para adubo. Entrega, a teus pés o Peso do Corpo, as Tristezas do Coração e as Incertezas da Alma."
      },
      {
        id: "alegria_viver",
        number: 19,
        name: "Alegria de Viver",
        image: card19Pt,
        description: "Sou como uma criança que vê o sol todos os dias com a mesma alegria da primeira vez. Ao ligar me à Natureza Essencial da Vida volto a sentir o calor afectuoso de um dia de Sol."
      },
      {
        id: "relacionamentos_familiares",
        number: 20,
        name: "Relacionamentos Familiares",
        image: card20Pt,
        description: "Abdico de toda a Lógica que gere os meus Relacionamentos e Crenças. Ligo - me ao Instinto Amoroso e Inato que é a minha Força e a minha Luz."
      },
      {
        id: "confianca",
        number: 21,
        name: "Confiança",
        image: card21Pt,
        description: "Hoje assino por baixo, no contrato de Confiança que fiz com o Universo. Este é o símbolo do meu compromisso de Amor para com a minha Existência na Terra. Estou Preparada para a melhor versão de mim!"
      },
      {
        id: "nutricao_limpeza",
        number: 22,
        name: "Nutrição e Limpeza",
        image: card22Pt,
        description: "Nutre os teus sonhos com a tua energia e verás como o retorno se multiplica infinitamente. Sê como a água que flui por entre as pedras do rio, cheia de determinação no destino."
      },
      {
        id: "guerreiro_luz",
        number: 23,
        name: "Guerreiro da Luz",
        image: card23Pt,
        description: "Com cada Entrega trago uma Nova Primavera. Coloco tudo o que Sou em Tudo o que faço. Quando a minha entrega é Total, o Sucesso é Inequívoco. Faço da Luz a minha espada e opero como o cirurgião da Alma."
      },
      {
        id: "comunicacao",
        number: 24,
        name: "Comunicação",
        image: card24Pt,
        description: "Quando a Expressão verbal não chega para comunicares o que queres, torna- se um desafio o uso das palavras. É como conduzir um carro de corridas numa estrada nacional."
      },
      {
        id: "magia_transformacao",
        number: 25,
        name: "Magia da Transformação",
        image: card25Pt,
        description: "Deixo o Casulo para trás, Abro as minhas Asas e Transformo o Invisível em Visível. Honro a minha Inspiração Divina através da materialização dos meus Dons."
      },
      {
        id: "arqueologia",
        number: 26,
        name: "Arqueologia",
        image: card26Pt,
        description: "O Passado deixa de ser um reflexo daquilo que Sou Hoje. É apenas Arqueologia dos meus Antepassados que guardo como Compreensão. Transcendo os Padrões que Herdei e Recomeço Inteira, Nova e Livre."
      },
      {
        id: "passagem",
        number: 27,
        name: "A Passagem",
        image: card27Pt,
        description: "A primeira porta é a que abre todas as outras. Não há como saltar etapas. A escolha é um processo tão constante quanto a Evolução."
      },
      {
        id: "materializacao_estrutura",
        number: 28,
        name: "Materialização e Estrutura",
        image: card28Pt,
        description: "Não preciso de agenda se ouvir atentamente o universo a cada segundo. Nada do que é importante ficará por fazer. Quando escuto com os ouvidos do Coração o que há a fazer, tudo o que faço tem Sucesso garantido!"
      },
      {
        id: "coragem",
        number: 29,
        name: "Coragem",
        image: card29Pt,
        description: "Vivo com reverência a coragem de Ser quem Eu Sou. Descubro mais e mais sobre os mistérios do meu Ser e celebro cada passo desta maravilhosa descoberta!"
      },
      {
        id: "arvore_vida",
        number: 30,
        name: "Árvore da Vida",
        image: card30Pt,
        description: "Eu sou a árvore da minha Vida. Nos ramos, os meus ascendentes e descendentes contam a minha história. Eu rescrevo a minha história e a de todas as mulheres da minha família, a cada nova Estação."
      },
      {
        id: "graca_divina",
        number: 31,
        name: "Graça Divina",
        image: card31Pt,
        description: "Eu sou a pessoa mais importante da minha Vida. Quanto mais Sou, mais posso dar. Isto é importante para mim e para Todos. Coloco me em primeiro e faço girar a minha energia realizando a minha Missão."
      },
      {
        id: "fe",
        number: 32,
        name: "Fé",
        image: card32Pt,
        description: "Descubro os Milagres dentro de mim. Eu Sou a minha maior conquista e o meu maior desafio. Entrego-me em confiança e Amor por mim mesma. Tenho Fé na Vida, em Mim, no Universo e nos Outros."
      },
      {
        id: "visao_cosmica",
        number: 33,
        name: "Visão Cósmica",
        image: card33Pt,
        description: "Haverão inúmeros testes, para que percebas a diferença entre Ilusão, e aquilo que é. Trata-se do reconhecimento da Essência de qualquer coisa. Reconhece a Essência."
      },
      {
        id: "espirito_jardineiro",
        number: 34,
        name: "Espírito de Jardineiro",
        image: card34Pt,
        description: "Aquele que desperta a magia nos outros, já irradia magia de si mesmo. A Rosa Sagrada é o centro do seu templo e seu perfume desperta os sentidos de Todo o Jardim."
      },
      {
        id: "honra",
        number: 35,
        name: "Honra",
        image: card35Pt,
        description: "Eu sou justa comigo mesma. Honro a minha energia libertando me de tudo o que não é meu para carregar. Respeito me e Amo me, vivendo a minha Verdade."
      },
      {
        id: "reprogramacao_dna",
        number: 36,
        name: "Reprogramação DNA",
        image: card36Pt,
        description: "Sou muito mais do que a soma das minhas partes. Saio dos cálculos exactos, ainda para além da Luz e da Sombra. Não sou tanto o que penso Ser e Sentir, mas sim o Potencial ilimitado de todos os meus Sentimentos e Emoções."
      },
      {
        id: "escorrega_emocional",
        number: 37,
        name: "Escorrega Emocional",
        image: card37Pt,
        description: "Honro as Presenças da Bruxa e da Princesa na história de Encantar que é a minha Vida. Represento todos os papéis essenciais à vivência plena da minha Alma, desta forma permitindo a libertação Emocional que procuro."
      },
      {
        id: "meio_caminho",
        number: 38,
        name: "Meio Caminho",
        image: card38Pt,
        description: "Trabalha a Terra para que sintas que o chão que pisas, está sempre Receptivo a receber a Abundância. Rega o chão com as Emoções do teu Peito e tudo o que plantares crescerá Contigo."
      },
      {
        id: "som_mistico",
        number: 39,
        name: "Som Místico",
        image: card39Pt,
        description: "Sinto o chão que piso no bater do meu Coração. Esta é a Música da Terra que soa claramente nos meus ouvidos. Estou atento e deixo me guiar pelo som das suas Divinas notas."
      },
      {
        id: "milagres",
        number: 40,
        name: "Milagres",
        image: card40Pt,
        description: "Todas as coisas acontecem no momento certo, pela razão certa. Os Milagres são a confirmação de que estou no Meu Caminho. Não tenho pressa, substituo a Urgência pela Receptividade."
      },
      {
        id: "escadaria_ceu",
        number: 41,
        name: "Escadaria para o Céu",
        image: card41Pt,
        description: "Uno Tudo com a mesma coisa. Uno-me a mim com o todo. Não há divisão, no Universo infinito Tudo está ligado. Na construção das estruturas da minha vida, uso o Amor como Cimento."
      },
      {
        id: "escolha",
        number: 42,
        name: "Escolha",
        image: card42Pt,
        description: "Se é importante para ti vais arranjar uma maneira. Se não é importante para ti, vais arranjar uma desculpa. Domestico o meu animal Selvagem e liberto o meu animal doméstico."
      },
      {
        id: "maestro",
        number: 43,
        name: "Maestro",
        image: card43Pt,
        description: "Primeiro a invenção da roda, depois a do carro. A Forma move o Significado. Para ir mais longe Equilibro-me nos círculos da Vida que deslizam debaixo dos meus pés."
      },
      {
        id: "inteira",
        number: 44,
        name: "Inteira",
        image: card44Pt,
        description: "Para fazer ouvir a minha voz, baixo o meu volume e aumento a minha Intenção. Vivo a minha Verdade e Verbalizo com Confiança e Harmonia."
      },
      {
        id: "cortar_cordas",
        number: 45,
        name: "Cortar Cordas",
        image: card45Pt,
        description: "Liberto-me de todos os Contratos Energéticos que já não servem o propósito da minha Alma. Ao cortar estas Cordas estou mais Livre e Disponível para Comunicar com o Coração a minha verdadeira Essência."
      },
      {
        id: "tempo_divino",
        number: 46,
        name: "Tempo Divino",
        image: card46Pt,
        description: "Divine timing and perfect synchronicity in all aspects of life"
      }
    ],
    en: [
      {
        id: "internal_portal",
        number: 1,
        name: "Internal Portal",
        image: card1En,
        description: "I have clay from mud, from clay I create the form. I shape my life with my hands. I transform my Gifts into my connection and I materialize my Blessings. I access all Abundance, from a place within Me."
      },
      {
        id: "divine_fire",
        number: 2,
        name: "Divine Fire",
        image: card2En,
        description: "I am the fire that turns the wheel of Fortune that my life is and I reinvent my existence all the time. I celebrate this Magic in Connection and with Joy. I totally accept my nature."
      },
      {
        id: "child_interior_artist",
        number: 3,
        name: "Child Interior Artist",
        image: card3En,
        description: "I learn to Co-create with the Universe, He knows my essence and supports my Expression. I let myself be inspired by the Nature of things and people, always seeing Beauty everywhere."
      },
      {
        id: "beyond_veil",
        number: 4,
        name: "Beyond the Veil",
        image: card4En,
        description: "Every moment I receive the necessary information for the next moment. I drop the Veil of Illusion of time and receive this Present moment. I accept the Sacred and keep it in my DNA."
      },
      {
        id: "resize",
        number: 5,
        name: "Resize",
        image: card5En,
        description: "Tearing with the special cloak of expectations allows me to open a direct portal, to a deeper manifestation of the Being. As I discover New Things inside me, New Things outside me come to me."
      },
      {
        id: "precious_pearl",
        number: 6,
        name: "Precious Pearl",
        image: card6En,
        description: "If the Floor were Heaven, and Heaven were the ground ... nothing would change for You. In the Center your most Precious pearl would remain. You have the ability to discover the Hidden Pearls in the hearts around you."
      },
      {
        id: "rage",
        number: 7,
        name: "Rage",
        image: card7En,
        description: "Anger is an Alert to the size of your Unsatisfaction, which takes you back on the path. Anger is a cry, a plea ... it shows you the limits. It must be a reason for reflection."
      },
      {
        id: "clear_intention",
        number: 8,
        name: "Clear Intention",
        image: card8En,
        description: "Be clear in your verbal expression to yourself and the Other. Be Clear in your Commitment for your Purpose. Clearly be your Friend in all your Choices. Be Clairvoyant in your Heart."
      },
      {
        id: "balance_harmony",
        number: 9,
        name: "Balance & Harmony",
        image: card9En,
        description: "While the universe restores its balance, it rests in the Place within you. Just as the universe does not expect you to play its part, your goal is just to be happy."
      },
      {
        id: "light_love",
        number: 10,
        name: "Light and Love",
        image: card10En,
        description: "A Heart that does not demand explanation, has already met the Light. To You who know Unconditional Love, I do not give you words, but affection. Because I know you read on the lines of my Silence."
      },
      {
        id: "channel",
        number: 11,
        name: "Channel",
        image: card11En,
        description: "I open my channel and I communicate with my Divine Being. I am the messenger of the Divine. I communicate with assertiveness and confidence the messages I receive."
      },
      {
        id: "co_create",
        number: 12,
        name: "Co-Create",
        image: card12En,
        description: "I release my Emotions by giving them Shape. I organize my mental to the extent that I relate to the Forms that I Co-create with the Universe. I have my Liberation in my hands and with It I do Wonders!"
      },
      {
        id: "levels_consciousness",
        number: 13,
        name: "Levels of Consciousness",
        image: card13En,
        description: "From the first point of Light, to total clarity. No structure will be able to shade a Sun coming from within. I cross the various levels of consciousness, pierce dogmas and fears and transform structures."
      },
      {
        id: "instinct_organization",
        number: 14,
        name: "Instinct Organization",
        image: card14En,
        description: "I allow myself to be invaded by the energy of the earth, and cleanse all my Essence with a ray of green Light. In my House I keep only what is essential to the Soul."
      },
      {
        id: "bring_heaven_earth",
        number: 15,
        name: "Bring Heaven to Earth",
        image: card15En,
        description: "I light the sky so you can read clearly on the lines beyond the darkness. Heaven speaks to You in the language of the Stars. So you speak the language of Heaven with others."
      },
      {
        id: "dream_library",
        number: 16,
        name: "Dream Library",
        image: card16En,
        description: "I am first, at the service of my Soul. When I am a whole, I inspire Others to make their paths. There is no difference between Dream and Reality, when I already live what I am."
      },
      {
        id: "ancestors",
        number: 17,
        name: "Ancestors",
        image: card17En,
        description: "For many lives, I honor my tribe through my own transformation. Personal achievement is the tribe's achievement. These achievements are part of my DNA and the DNA of my descendants."
      },
      {
        id: "deliver_earth",
        number: 18,
        name: "Deliver to Earth",
        image: card18En,
        description: "Drop everything that has no longer use but for fertilizer. Deliver, at your feet, the Weight of the Body, the Sorrows of the Heart and the Uncertainties of the Soul."
      },
      {
        id: "joy_living",
        number: 19,
        name: "Joy of Living",
        image: card19En,
        description: "I am like a child who sees the sun every day with the same joy as the first time. When I connect to the Essential Nature of Life, I feel the warmth of a sunny day again."
      },
      {
        id: "family_relationships",
        number: 20,
        name: "Family Relationships",
        image: card20En,
        description: "I give up all the Logic that manages my Relationships and Beliefs. I connect myself to the Love and Innate Instinct that is my Strength and my Light."
      },
      {
        id: "trust",
        number: 21,
        name: "Trust",
        image: card21En,
        description: "Today I sign below, in the Trust contract I made with the Universe. This is the symbol of my love commitment to my existence on earth. I am prepared for the best version of Myself."
      },
      {
        id: "nutrition_cleansing",
        number: 22,
        name: "Nutrition and Cleansing",
        image: card22En,
        description: "Nourish your dreams with your energy and you will see how the return multiplies infinitely. Be like the water flowing between the river rocks full of determination in your destiny."
      },
      {
        id: "light_warrior",
        number: 23,
        name: "Light Warrior",
        image: card23En,
        description: "With each Delivery I bring a New Spring. I put everything I am in everything I do. When my commitment is total, success is unequivocal. With my sword made of Light I operate as a Soul surgeon."
      },
      {
        id: "communication",
        number: 24,
        name: "Communication",
        image: card24En,
        description: "When verbal expression is not enough to communicate what you want, the use of words becomes a challenge. It's like driving a race car on a country road."
      },
      {
        id: "magic_transformation",
        number: 25,
        name: "Magic of Transformation",
        image: card25En,
        description: "I leave the cocoon behind, spread my wings and turn the invisible into visible. I honor my Divine Inspiration through the materialization of my Gifts."
      },
      {
        id: "archeology",
        number: 26,
        name: "Archeology",
        image: card26En,
        description: "The Past is no longer a reflection of what I am Today. It is only Archeology of my Ancestors that I keep as Understanding. Transcending the Patterns I Inherited and Restarting Complete, New and Free."
      },
      {
        id: "the_passing",
        number: 27,
        name: "The Passing",
        image: card27En,
        description: "The first door is the one that opens all the others. There is no way to skip steps. Choice is as constant a process as Evolution."
      },
      {
        id: "materialization_structure",
        number: 28,
        name: "Materialization and Structure",
        image: card28En,
        description: "I don't need an agenda if I listen carefully to the universe every second. Nothing important is left undone. When I hear with my Heart's ears what to do, everything I do has guaranteed success!"
      },
      {
        id: "courage",
        number: 29,
        name: "Courage",
        image: card29En,
        description: "I reverently live the courage to be who I am. I discover more and more about the mysteries of my Being and celebrate every step of this wonderful discovery!"
      },
      {
        id: "tree_life",
        number: 30,
        name: "Tree of Life",
        image: card30En,
        description: "I am the tree of my Life. In the branches, my ancestors and descendants tell my story. I rewrite my story and that of all the women in my family, in each new season."
      },
      {
        id: "divine_grace",
        number: 31,
        name: "Divine Grace",
        image: card31En,
        description: "I am the most important person in my life. The more I am, the more I can give. This is important for me and for everyone. I put myself first and I spin my energy doing my Mission."
      },
      {
        id: "faith",
        number: 32,
        name: "Faith",
        image: card32En,
        description: "I discover the Miracles within me. I am my greatest achievement and my greatest challenge. I surrender in confidence and love for myself. I have Faith in Life, in Me, in the Universe and in Others."
      },
      {
        id: "cosmic_vision",
        number: 33,
        name: "Cosmic Vision",
        image: card33En,
        description: "There will be countless tests, so that you can understand the difference between Illusion, and what is. It is the recognition of the Essence of anything. I recognize the Essence."
      },
      {
        id: "gardener_spirit",
        number: 34,
        name: "Spirit of the Gardner",
        image: card34En,
        description: "He who awakens magic in others, already radiates magic from himself. The sacred rose is the center of his temple and its perfume awakens the senses of the Whole Garden."
      },
      {
        id: "honor",
        number: 35,
        name: "Honor",
        image: card35En,
        description: "I am fair to myself. I honor my energy by freeing myself of everything that is not mine to carry. I respect myself and I love myself, living my Truth."
      },
      {
        id: "dna_reprogramming",
        number: 36,
        name: "DNA Reprogramming",
        image: card36En,
        description: "I am much more than the sum of my parts. I leave the exact calculations, still beyond the Light and the Shadow. I am not so much what I think to be and to feel, but the unlimited Potential of all my Feelings and Emotions."
      },
      {
        id: "emotional_slide",
        number: 37,
        name: "Emotional Slide",
        image: card37En,
        description: "I honor the Presences of the Witch and Princess in the story of Enchantment that is my Life. I represent all essential roles to the full experience of my Soul, thus allowing the Emotional release I seek."
      },
      {
        id: "halfway",
        number: 38,
        name: "Halfway",
        image: card38En,
        description: "Work the Earth so that you feel that the ground you walk on is always Receptive to receive Abundance. Water the floor with the Emotions of your Chest and everything you plant will grow with You."
      },
      {
        id: "mystic_sound",
        number: 39,
        name: "Mystical Sound",
        image: card39En,
        description: "I feel the ground I walk on in the beat of my Heart. This is the Music of the Earth that rings clearly in my ears. I am attentive and let myself be guided by the sound of your Divine notes."
      },
      {
        id: "miracles",
        number: 40,
        name: "Miracles",
        image: card40En,
        description: "All things happen at the right time, for the right reason. Miracles are confirmation that I am on My Way. I'm in no hurry, I replace Urgency with Receptivity."
      },
      {
        id: "stairway_heaven",
        number: 41,
        name: "Stairs to Heaven",
        image: card41En,
        description: "I unify All with the same thing. I join myself with the whole. There is no division, in the All One infinite Universe is connected. In building the structures of my life, I use Love as a cement."
      },
      {
        id: "choice",
        number: 42,
        name: "Choice",
        image: card42En,
        description: "If it's important to you, you'll find a way. If it's not important to you, you'll find an excuse. I domesticate my wild animal and free my domestic animal."
      },
      {
        id: "maestro",
        number: 43,
        name: "Maestro",
        image: card43En,
        description: "First the invention of the wheel, then the car. Form moves Meaning. To go further I balance in the circles of Life that slip under my feet."
      },
      {
        id: "whole",
        number: 44,
        name: "Whole",
        image: card44En,
        description: "To make my voice heard, I lower my volume and raise my Intent. I live my Truth and I speak with Confidence and Harmony. May everything that is said in words be the manifestation of the Truth of my Soul."
      },
      {
        id: "cut_strings",
        number: 45,
        name: "Cut Strings",
        image: card45En,
        description: "I free myself from all Energy Contracts that no longer serve the purpose of my Soul. By cutting these Strings I am more Free and Available to Communicate with the Heart my true Essence."
      },
      {
        id: "divine_time",
        number: 46,
        name: "Divine Time",
        image: card46En,
        description: "Divine timing and perfect synchronicity in all aspects of life, trusting the universe's perfect orchestration of events."
      }
    ],
    es: [
      {
        id: "portal_interior",
        number: 1,
        name: "Portal Interior",
        image: "/src/assets/cards/es/1_es.jpg",
        description: "Una puerta hacia la sabiduría interior y el autodescubrimiento"
      },
      {
        id: "fuego_divino",
        number: 2,
        name: "Fuego Divino",
        image: "/src/assets/cards/es/2_es.jpg",
        description: "Fuego divino que ilumina y transforma"
      },
      {
        id: "nino_interior",
        number: 3,
        name: "Niño Interior",
        image: "/src/assets/cards/es/3_es.jpg",
        description: "La esencia pura de tu niño interior"
      },
      {
        id: "mas_alla_velo",
        number: 4,
        name: "Más Allá del Velo",
        image: "/src/assets/cards/es/4_es.jpg",
        description: "Más allá del velo de la percepción ordinaria"
      },
      {
        id: "redimensionar",
        number: 5,
        name: "Redimensionar",
        image: "/src/assets/cards/es/5_es.jpg",
        description: "Reformando y transformando tu realidad"
      },
      {
        id: "perla_preciosa",
        number: 6,
        name: "Perla Preciosa",
        image: "/src/assets/cards/es/6_es.jpg",
        description: "Una perla preciosa de sabiduría y belleza"
      },
      {
        id: "kawa",
        number: 7,
        name: "Kawa",
        image: "/src/assets/cards/es/7_es.jpg",
        description: "Ceremonia sagrada y conexión ritual"
      },
      {
        id: "intencion_clara",
        number: 8,
        name: "Intención Clara",
        image: "/src/assets/cards/es/8_es.jpg",
        description: "Intención clara manifestándose en realidad"
      },
      {
        id: "equilibrio_armonia",
        number: 9,
        name: "Equilibrio y Armonía",
        image: "/src/assets/cards/es/9_es.jpg",
        description: "Equilibrio perfecto y flujo armonioso"
      },
      {
        id: "luz_amor",
        number: 10,
        name: "Luz y Amor",
        image: "/src/assets/cards/es/10_es.jpg",
        description: "Luz divina y amor incondicional"
      }
    ]
  },
  metadata: {
    version: "1.0",
    totalCards: 46,
    languages: ["pt", "en", "es"],
    cardBack: "/src/assets/card-back.png"
  }
};

export const getCardsByLanguage = (language: Language): TarotCard[] => {
  return tarotCards.cards[language] || tarotCards.cards.en;
};

export const getCardById = (id: string, language: Language): TarotCard | undefined => {
  const cards = getCardsByLanguage(language);
  return cards.find(card => card.id === id);
};

export const getRandomCards = (count: number, language: Language): TarotCard[] => {
  const cards = getCardsByLanguage(language);
  const shuffled = [...cards].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, cards.length));
};
