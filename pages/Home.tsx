
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, ShieldCheck, Search, Database, ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';
import { Book } from '../types';
import { api } from '../services/mockApi';

const Home: React.FC = () => {
  const [featured, setFeatured] = useState<Book[]>([]);

  useEffect(() => {
    api.getBooks().then(books => setFeatured(books.slice(0, 4)));
  }, []);

  const features = [
    { title: 'Easy Management', desc: 'Powerful CRUD tools to manage your catalog effortlessly.', icon: Zap },
    { title: 'Secure Admin', desc: 'Enterprise-grade authentication for your bookstore staff.', icon: ShieldCheck },
    { title: 'Fast Search', desc: 'Instant filtering and indexing across thousands of titles.', icon: Search },
    { title: 'Reliable Data', desc: 'Backed by a high-performance MySQL database structure.', icon: Database },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="overflow-x-hidden"
    >
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 bg-indigo-50 overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-indigo-200 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-amber-200 rounded-full blur-3xl opacity-30"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight"
            >
              BookWords – <span className="text-indigo-600">Smart Book</span> Management System
            </motion.h1>
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mt-6 text-xl text-gray-600"
            >
              The ultimate platform for book lovers in Pakistan. Browse thousands of titles or manage your bookstore with a professional-grade admin suite.
            </motion.p>
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-10 flex flex-col sm:flex-row justify-center gap-4"
            >
              <Link 
                to="/browse" 
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-indigo-600 rounded-2xl shadow-xl hover:bg-indigo-700 hover:scale-105 transition-all duration-300 group"
              >
                Browse Books
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/admin/login" 
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-indigo-600 bg-white border-2 border-indigo-600 rounded-2xl hover:bg-indigo-50 transition-all duration-300"
              >
                Admin Login
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Books */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Featured Books</h2>
              <p className="text-gray-500 mt-2">Curated selection of our bestsellers and new arrivals.</p>
            </div>
            <Link to="/browse" className="text-indigo-600 font-semibold hover:underline flex items-center">
              View all <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featured.map((book, idx) => (
              <motion.div
                key={book.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative bg-white rounded-3xl p-4 shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100"
              >
                <div className="aspect-[2/3] w-full overflow-hidden rounded-2xl bg-gray-100 mb-4">
                  <img src={book.image} alt={book.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <h3 className="font-bold text-gray-900 truncate">{book.title}</h3>
                <p className="text-gray-500 text-sm mb-2">{book.author}</p>
                <div className="flex justify-between items-center">
                  <span className="text-indigo-600 font-bold text-lg">RS. {book.price.toLocaleString()}</span>
                  <Link to={`/book/${book.id}`} className="p-2 bg-indigo-50 text-indigo-600 rounded-full hover:bg-indigo-600 hover:text-white transition-colors">
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Cards */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Why Choose BookWords?</h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">We offer a robust platform designed for both efficiency and user experience in the local market.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f, i) => (
              <motion.div 
                key={i}
                whileHover={{ scale: 1.05 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all"
              >
                <div className="bg-indigo-100 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                  <f.icon className="h-6 w-6 text-indigo-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{f.title}</h3>
                <p className="text-gray-600">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-gray-800 pb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-6">
                <BookOpen className="h-8 w-8 text-indigo-500" />
                <span className="text-2xl font-bold">BookWords</span>
              </div>
              <p className="text-gray-400 max-w-sm">Elevating the way books are managed and shared across Pakistan. Our platform connects thousands of readers with the titles they love.</p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-6">Quick Links</h4>
              <ul className="space-y-4 text-gray-400">
                <li><Link to="/" className="hover:text-indigo-400 transition-colors">Home</Link></li>
                <li><Link to="/browse" className="hover:text-indigo-400 transition-colors">Browse Books</Link></li>
                <li><Link to="/admin/login" className="hover:text-indigo-400 transition-colors">Admin Portal</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-6">Contact</h4>
              <ul className="space-y-4 text-gray-400">
                <li>support@bookwords.app</li>
                <li>+92 (300) 123-4567</li>
                <li>Karachi, Pakistan</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 text-center text-gray-500 text-sm">
            © {new Date().getFullYear()} BookWords Inc. All rights reserved. Built with precision and passion.
          </div>
        </div>
      </footer>
    </motion.div>
  );
};

export default Home;
