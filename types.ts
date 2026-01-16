export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  tags: string[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Review {
  id: number;
  name: string;
  rating: number;
  comment: string;
  avatar: string;
}
