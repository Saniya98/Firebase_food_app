export interface Dish {
  id: number;
  name: string;
  description: string;
  price: number;
  prepTime: number; // in minutes
  image: string;
  dataAiHint: string;
}

export interface CartItem extends Dish {
  quantity: number;
}
