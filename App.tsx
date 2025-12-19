
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Browse from './pages/Browse';
import BookDetails from './pages/BookDetails';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import AdminBooks from './pages/AdminBooks';
import AdminOrders from './pages/AdminOrders';
import CartPage from './pages/CartPage';
import { CartItem, Book, User } from './types';
import { api } from './services/mockApi';

// Fix: Moved ProtectedRoute outside the main component to avoid re-creation on render and fix children type inference errors
// Updated: Made children optional to resolve "Property 'children' is missing in type" JSX error during prop checking
interface ProtectedRouteProps {
  children?: React.ReactNode;
  user: User | null;
}

const ProtectedRoute = ({ children, user }: ProtectedRouteProps) => {
  if (!user || user.role !== 'admin') {
    return <Navigate to="/admin/login" />;
  }
  return <>{children}</>;
};

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [user, setUser] = useState<User | null>(api.getCurrentUser());

  const addToCart = (book: Book) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === book.id);
      if (existing) {
        return prev.map(item => item.id === book.id ? { ...item, cartQuantity: item.cartQuantity + 1 } : item);
      }
      return [...prev, { ...book, cartQuantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateCartQuantity = (id: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(id);
      return;
    }
    setCart(prev => prev.map(item => item.id === id ? { ...item, cartQuantity: qty } : item));
  };

  const clearCart = () => setCart([]);

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar cartCount={cart.reduce((acc, item) => acc + item.cartQuantity, 0)} />
        <main className="flex-1">
          <AnimatePresence mode="wait">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/browse" element={<Browse onAddToCart={addToCart} />} />
              <Route path="/book/:id" element={<BookDetails onAddToCart={addToCart} />} />
              <Route path="/cart" element={<CartPage cart={cart} updateQuantity={updateCartQuantity} remove={removeFromCart} clearCart={clearCart} />} />
              <Route path="/admin/login" element={<Login onLoginSuccess={setUser} />} />

              {/* Protected Admin Routes */}
              <Route path="/admin/dashboard" element={<ProtectedRoute user={user}><AdminDashboard /></ProtectedRoute>} />
              <Route path="/admin/books" element={<ProtectedRoute user={user}><AdminBooks /></ProtectedRoute>} />
              <Route path="/admin/orders" element={<ProtectedRoute user={user}><AdminOrders /></ProtectedRoute>} />
              <Route path="/admin/users" element={<ProtectedRoute user={user}><div className="p-10"><h1 className="text-2xl font-bold">User Management (Coming Soon)</h1></div></ProtectedRoute>} />
              
              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </AnimatePresence>
        </main>
      </div>
    </Router>
  );
};

export default App;
