export interface Quote {
  id: string;
  text: string;
  type: 'romantic' | 'personal';
  author?: string;
}

export const quotes: Quote[] = [
  {
    id: '1',
    text: 'You are my today and all of my tomorrows.',
    type: 'romantic',
    author: 'Leo Christopher',
  },
  {
    id: '2',
    text: 'Every moment with you is a treasure. You make my world brighter, my heart fuller, and my life complete.',
    type: 'personal',
  },
  {
    id: '3',
    text: 'I love you not only for what you are, but for what I am when I am with you.',
    type: 'romantic',
    author: 'Roy Croft',
  },
  {
    id: '4',
    text: 'Thank you for being patient with me, for believing in us, and for choosing me every single day.',
    type: 'personal',
  },
  {
    id: '5',
    text: 'In all the world, there is no heart for me like yours. In all the world, there is no love for you like mine.',
    type: 'romantic',
    author: 'Maya Angelou',
  },
  {
    id: '6',
    text: 'You are the reason I smile, the reason I breathe, the reason I believe in love.',
    type: 'personal',
  },
  {
    id: '7',
    text: 'I swear I couldn\'t love you more than I do right now, and yet I know I will tomorrow.',
    type: 'romantic',
    author: 'Leo Christopher',
  },
  {
    id: '8',
    text: 'Every day with you is a new adventure, every moment a precious memory in the making.',
    type: 'personal',
  },
  {
    id: '9',
    text: 'You are my sun, my moon, and all my stars.',
    type: 'romantic',
    author: 'E.E. Cummings',
  },
  {
    id: '10',
    text: 'I promise to love you through every sunrise and sunset, through every joy and challenge.',
    type: 'personal',
  },
];
