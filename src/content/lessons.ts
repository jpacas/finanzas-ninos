export type Lesson = {
  id: string;
  title: string;
  ageRange: string;
  minutes: number;
  story: string[];
  keyIdeas: string[];
  activity: string;
  game?: 'needs-wants' | 'jars' | 'piggy';
};

export const lessons: Lesson[] = [
  {
    id: 'needs-vs-wants',
    title: 'Necesidades vs. Deseos',
    ageRange: '6–8',
    minutes: 6,
    game: 'needs-wants',
    story: [
      'Sofi tiene 10 monedas. Quiere un helado, pero también necesita su cuaderno para la escuela.',
      'Aprende a separar lo que NECESITA de lo que DESEA.'
    ],
    keyIdeas: [
      'Necesidad: algo importante para vivir o aprender (comida, casa, útiles).',
      'Deseo: algo que me gusta, pero puedo esperar (juguetes, dulces).',
      'Si elijo una cosa, a veces no puedo comprar otra (eso se llama “elegir”).'
    ],
    activity: 'Elige: de esta lista, marca 3 necesidades y 3 deseos.'
  },
  {
    id: 'save-and-goals',
    title: 'Ahorrar para una Meta (Alcancía)',
    ageRange: '6–8',
    minutes: 7,
    game: 'piggy',
    story: [
      'Leo quiere una bicicleta. Cuesta 50 monedas.',
      'Decide ahorrar 5 monedas por semana. ¿Cuántas semanas necesita?'
    ],
    keyIdeas: [
      'Meta: lo que quiero lograr (algo concreto).',
      'Plan: cuánto guardar y cada cuánto.',
      'Pequeños ahorros se vuelven grandes con el tiempo.'
    ],
    activity: 'Crea tu meta: ¿qué quieres?, ¿cuánto cuesta?, ¿cuánto ahorrarás por semana?'
  },
  {
    id: 'money-jars',
    title: 'Los 3 Frascos: Gastar, Ahorrar, Compartir',
    ageRange: '6–8',
    minutes: 7,
    game: 'jars',
    story: [
      'Maya recibe 12 monedas. Las divide en 3 frascos para no gastarlas todas.',
      'Así aprende a planear sin dejar de disfrutar.'
    ],
    keyIdeas: [
      'Gastar: para cosas pequeñas y divertidas.',
      'Ahorrar: para metas grandes.',
      'Compartir: para ayudar o regalar.'
    ],
    activity: 'Reparte 12 monedas en 3 frascos. Explica por qué elegiste esa cantidad.'
  }
];
