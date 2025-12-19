
export enum OrderStatus {
  PENDING = 'Pending',
  APPROVED = 'Approved',
  DELIVERED = 'Delivered'
}

export interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  price: number;
  quantity: number;
  description: string;
  image: string;
  createdAt: string;
}

export interface OrderItem {
  bookId: string;
  title: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  userId: string;
  userName: string;
  totalPrice: number;
  status: OrderStatus;
  items: OrderItem[];
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
}

export interface CartItem extends Book {
  cartQuantity: number;
}
