import { Product, Review } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Royal Miswak Case",
    category: "Accessories",
    price: 15.00,
    image: "https://i.pinimg.com/1200x/08/07/92/080792f8c8b68d15276856c877c3a050.jpg",
    description: "Keep your Miswak fresh and hygienic with our premium breathable case.",
    tags: ["New", "Bestseller"]
  },
  {
    id: 2,
    name: "Fresh Olive Miswak",
    category: "Miswak",
    price: 4.50,
    image: "https://i.pinimg.com/1200x/d5/be/2b/d5be2bd874d2e93d297e9db262c6c92e.jpg",
    description: "Hand-picked olive tree roots, known for their earthy aroma and durability.",
    tags: ["Natural"]
  },
  {
    id: 3,
    name: "Black Seed Oil",
    category: "Health",
    price: 24.99,
    image: "https://i.pinimg.com/1200x/96/f4/cd/96f4cdb2d9c060b04f1f59db6d787ecf.jpg",
    description: "Pure, cold-pressed Nigella Sativa oil for immune support.",
    tags: ["Organic"]
  },
  {
    id: 4,
    name: "Salvadora Persica Bundle",
    category: "Miswak",
    price: 12.00,
    image: "https://i.pinimg.com/1200x/c6/43/c0/c643c000424c2b900f0480bafb5f1b75.jpg",
    description: "A 3-pack of our classic Peelu miswak, vacuum sealed for freshness.",
    tags: ["Value Pack"]
  },
];

export const REVIEWS: Review[] = [
  {
    id: 1,
    name: "Ahmed S.",
    rating: 5,
    comment: "The quality of the miswak is unmatched. It arrived fresh and moist.",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d"
  },
  {
    id: 2,
    name: "Sarah K.",
    rating: 5,
    comment: "Love the holder! It looks so elegant in my bathroom. Very clean design.",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026024d"
  },
  {
    id: 3,
    name: "Bilal M.",
    rating: 4,
    comment: "Fast shipping and great packaging. Will order again.",
    avatar: "https://i.pravatar.cc/150?u=a04258a2462d826712d"
  }
];
