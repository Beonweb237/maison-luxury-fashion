export interface LookbookItem {
  id: string;
  image: string;
  title: string;
  description: string;
  productIds: string[];
}

export const lookbookItems: LookbookItem[] = [
  {
    id: '1',
    image: '/lookbook-1.jpg',
    title: 'The Palazzo Collection',
    description: 'Elegant silhouettes inspired by Italian architecture.',
    productIds: ['3', '4', '5'],
  },
  {
    id: '2',
    image: '/lookbook-2.jpg',
    title: 'Evening Elegance',
    description: 'Sophisticated pairings for formal occasions.',
    productIds: ['1', '2', '4'],
  },
  {
    id: '3',
    image: '/lookbook-3.jpg',
    title: 'Details Matter',
    description: 'A study in textures and refined accessories.',
    productIds: ['5', '4', '8'],
  },
  {
    id: '4',
    image: '/lookbook-4.jpg',
    title: 'Sunset Soiree',
    description: 'Dramatic pieces for unforgettable moments.',
    productIds: ['2', '6', '8'],
  },
  {
    id: '5',
    image: '/lookbook-5.jpg',
    title: 'Autumn Walk',
    description: 'Layered looks for the changing season.',
    productIds: ['3', '5', '7'],
  },
  {
    id: '6',
    image: '/lookbook-6.jpg',
    title: 'Golden Hour',
    description: 'Jewelry and accessories that catch the light.',
    productIds: ['4', '5', '12'],
  },
];
