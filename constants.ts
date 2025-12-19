
import { Book, Order, OrderStatus } from './types';

export const COLORS = {
  primary: '#4F46E5',
  secondary: '#F59E0B',
  bg: '#F9FAFB',
  text: '#111827',
  muted: '#374151'
};

export const INITIAL_BOOKS: Book[] = [
  {
    id: '1',
    title: 'The Midnight Library',
    author: 'Matt Haig',
    category: 'Fiction',
    price: 1850,
    quantity: 15,
    description: 'Between life and death there is a library, and within that library, the shelves go on forever. Every book provides a chance to try another life you could have lived.',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400&h=600',
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    title: 'Atomic Habits',
    author: 'James Clear',
    category: 'Self-Help',
    price: 2400,
    quantity: 32,
    description: 'No matter your goals, Atomic Habits offers a proven framework for improving—every day.',
    image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=400&h=600',
    createdAt: new Date().toISOString()
  },
  {
    id: '3',
    title: 'Project Hail Mary',
    author: 'Andy Weir',
    category: 'Sci-Fi',
    price: 2150,
    quantity: 8,
    description: 'Ryland Grace is the sole survivor on a desperate, last-chance mission—and if he fails, humanity and the earth itself will perish.',
    image: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=400&h=600',
    createdAt: new Date().toISOString()
  },
  {
    id: '4',
    title: 'Deep Work',
    author: 'Cal Newport',
    category: 'Productivity',
    price: 1950,
    quantity: 21,
    description: 'Deep work is the ability to focus without distraction on a cognitively demanding task.',
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=400&h=600',
    createdAt: new Date().toISOString()
  }
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-101',
    userId: 'U1',
    userName: 'John Doe',
    totalPrice: 4250,
    status: OrderStatus.PENDING,
    items: [
      { bookId: '1', title: 'The Midnight Library', quantity: 1, price: 1850 },
      { bookId: '2', title: 'Atomic Habits', quantity: 1, price: 2400 }
    ],
    createdAt: new Date().toISOString()
  }
];

export const CATEGORIES = ['Fiction', 'Non-Fiction', 'Sci-Fi', 'Self-Help', 'Productivity', 'Romance', 'Mystery'];
