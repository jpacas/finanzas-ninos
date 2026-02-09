export type Level = {
  id: string;
  title: string;
  lessonId: string;
  costCoins: number;
};

export type World = {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  neon: string;
  levels: Level[];
};

export const worlds: World[] = [
  {
    id: 'world-shop',
    title: 'Mundo 1: La Tienda',
    subtitle: 'Elegir: necesidad o deseo',
    icon: '🛒',
    neon: '#00E5FF',
    levels: [
      { id: 'shop-1', title: 'Nivel 1: ¿Necesidad o deseo?', lessonId: 'needs-vs-wants', costCoins: 0 },
      { id: 'shop-2', title: 'Nivel 2: Quiz rápido', lessonId: 'needs-vs-wants', costCoins: 8 },
    ],
  },
  {
    id: 'world-piggy',
    title: 'Mundo 2: La Alcancía',
    subtitle: 'Ahorrar para una meta',
    icon: '🐷',
    neon: '#FF00F5',
    levels: [
      { id: 'piggy-1', title: 'Nivel 1: Meta pequeña', lessonId: 'save-and-goals', costCoins: 10 },
      { id: 'piggy-2', title: 'Nivel 2: Meta mediana', lessonId: 'save-and-goals', costCoins: 14 },
    ],
  },
  {
    id: 'world-jars',
    title: 'Mundo 3: Los Frascos',
    subtitle: 'Gastar / Ahorrar / Compartir',
    icon: '🫙',
    neon: '#7CFF00',
    levels: [
      { id: 'jars-1', title: 'Nivel 1: Repartir monedas', lessonId: 'money-jars', costCoins: 18 },
      { id: 'jars-2', title: 'Nivel 2: Balance perfecto', lessonId: 'money-jars', costCoins: 22 },
    ],
  },
];
