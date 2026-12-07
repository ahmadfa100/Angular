export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  brand?: string;
  price: number;
  discountPercentage?: number;
  rating: number;
  stock?: number;
  thumbnail: string;
  images?: string[];
  sku?: string;
  weight?: number;
  dimensions?: {
    width: number;
    height: number;
    depth: number;
  };
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Customer {
  name: string;
  email: string;
  phone: string;
  address: string;
}

export interface Order {
  id: number;
  customer: Customer;
  items: CartItem[];
  total: number;
}

export function salePrice(product: Product): number {
  const discount = product.discountPercentage ?? 0;
  const price = product.price * (1 - discount / 100);
  return Math.round(price * 100) / 100;
}
