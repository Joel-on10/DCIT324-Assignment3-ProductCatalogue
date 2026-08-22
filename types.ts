export interface Product {
  id: string;
  name: string;
  price: number;
  rating: number;
  image: string;
  description: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type RootStackParamList = {
  ProductList: undefined;
  ProductDetails: { product: Product };
};
