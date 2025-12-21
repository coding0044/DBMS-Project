
import { Book, Order, User, OrderStatus } from '../types';
import { INITIAL_BOOKS, MOCK_ORDERS } from '../constants';

const STORAGE_KEYS = {
  BOOKS: 'bw_books',
  ORDERS: 'bw_orders',
  USER: 'bw_user'
};

const getFromStorage = <T,>(key: string, defaultValue: T): T => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : defaultValue;
};

const setToStorage = <T,>(key: string, data: T): void => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const api = {
  // Books
  getBooks: async (): Promise<Book[]> => {
    return getFromStorage<Book[]>(STORAGE_KEYS.BOOKS, INITIAL_BOOKS);
  },
  getBookById: async (id: string): Promise<Book | undefined> => {
    const books = await api.getBooks();
    return books.find(b => b.id === id);
  },
  createBook: async (book: Omit<Book, 'id' | 'createdAt'>): Promise<Book> => {
    const books = await api.getBooks();
    const newBook: Book = {
      ...book,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString()
    };
    setToStorage(STORAGE_KEYS.BOOKS, [newBook, ...books]);
    return newBook;
  },
  updateBook: async (id: string, updates: Partial<Book>): Promise<Book> => {
    const books = await api.getBooks();
    const index = books.findIndex(b => b.id === id);
    if (index === -1) throw new Error('Book not found');
    books[index] = { ...books[index], ...updates };
    setToStorage(STORAGE_KEYS.BOOKS, books);
    return books[index];
  },
  deleteBook: async (id: string): Promise<void> => {
    const books = await api.getBooks();
    setToStorage(STORAGE_KEYS.BOOKS, books.filter(b => b.id !== id));
  },

  // Orders
  getOrders: async (): Promise<Order[]> => {
    return getFromStorage<Order[]>(STORAGE_KEYS.ORDERS, MOCK_ORDERS);
  },
  createOrder: async (order: Omit<Order, 'id' | 'createdAt' | 'status'>): Promise<Order> => {
    const orders = await api.getOrders();
    const newOrder: Order = {
      ...order,
      id: `ORD-${Math.floor(Math.random() * 9000 + 1000)}`,
      status: OrderStatus.PENDING,
      createdAt: new Date().toISOString()
    };
    setToStorage(STORAGE_KEYS.ORDERS, [newOrder, ...orders]);
    return newOrder;
  },
  updateOrderStatus: async (id: string, status: OrderStatus): Promise<Order> => {
    const orders = await api.getOrders();
    const index = orders.findIndex(o => o.id === id);
    if (index === -1) throw new Error('Order not found');
    orders[index].status = status;
    setToStorage(STORAGE_KEYS.ORDERS, orders);
    return orders[index];
  },

  // Auth
  login: async (email: string, pass: string): Promise<User> => {
    // Updated admin credentials as requested
    if (email === 'faraz.maju@gmail.com' && pass === 'Ghanghro2024') {
      const user: User = { id: 'admin1', name: 'Faraz Admin', email, role: 'admin' };
      setToStorage(STORAGE_KEYS.USER, user);
      return user;
    }
    throw new Error('Invalid credentials');
  },
  getCurrentUser: (): User | null => {
    return getFromStorage<User | null>(STORAGE_KEYS.USER, null);
  },
  logout: () => {
    localStorage.removeItem(STORAGE_KEYS.USER);
  }
};
