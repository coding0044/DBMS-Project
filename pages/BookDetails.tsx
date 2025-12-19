
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ShoppingCart, Star, Heart, Share2, ShieldCheck, Truck } from 'lucide-react';
import { api } from '../services/mockApi';
import { Book } from '../types';

interface BookDetailsProps {
  onAddToCart: (book: Book) => void;
}

const BookDetails: React.FC<BookDetailsProps> = ({ onAddToCart }) => {
  const { id } = useParams<{ id: string }>();
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      api.getBookById(id).then(res => {
        if (res) setBook(res);
        setLoading(false);
      });
    }
  }, [id]);

  if (loading) return <div className="p-20 text-center text-indigo-600 font-bold">Loading book details...</div>;
  if (!book) return <div className="p-20 text-center">Book not found.</div>;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
    >
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center text-gray-500 hover:text-indigo-600 font-semibold mb-8 transition-colors group"
      >
        <ArrowLeft className="mr-2 h-5 w-5 group-hover:-translate-x-1 transition-transform" />
        Back to Results
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Left: Image */}
        <div className="relative">
          <motion.div 
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="rounded-[40px] overflow-hidden shadow-2xl border-8 border-white"
          >
            <img src={book.image} alt={book.title} className="w-full aspect-[3/4] object-cover" />
          </motion.div>
          <div className="absolute top-6 right-6 space-y-3">
            <button className="bg-white/80 backdrop-blur p-3 rounded-full text-gray-600 hover:text-red-500 shadow-xl transition-all">
              <Heart className="h-6 w-6" />
            </button>
            <button className="bg-white/80 backdrop-blur p-3 rounded-full text-gray-600 hover:text-indigo-600 shadow-xl transition-all">
              <Share2 className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Right: Info */}
        <div className="flex flex-col">
          <div className="mb-8">
            <span className="inline-block bg-indigo-50 text-indigo-600 px-4 py-1.5 rounded-full text-sm font-bold mb-4">
              {book.category}
            </span>
            <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-2 leading-tight">{book.title}</h1>
            <p className="text-2xl text-gray-500 font-medium">by <span className="text-indigo-600">{book.author}</span></p>
          </div>

          <div className="flex items-center space-x-4 mb-8">
            <div className="flex text-amber-500">
              {[1, 2, 3, 4, 5].map(i => <Star key={i} className="h-5 w-5 fill-current" />)}
            </div>
            <span className="text-gray-400 font-medium">(4.8 / 5.0)</span>
            <span className="text-gray-300">|</span>
            <span className={`font-bold ${book.quantity > 0 ? 'text-emerald-600' : 'text-red-600'}`}>
              {book.quantity > 0 ? `In Stock (${book.quantity})` : 'Out of Stock'}
            </span>
          </div>

          <p className="text-lg text-gray-600 leading-relaxed mb-10">
            {book.description}
          </p>

          <div className="bg-gray-50 p-8 rounded-[32px] border border-gray-100 mb-10">
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-gray-400 font-bold uppercase tracking-widest text-xs mb-1">Total Price</p>
                <p className="text-4xl font-black text-gray-900">RS. {book.price.toLocaleString()}</p>
              </div>
              <div className="flex flex-col items-end text-sm text-gray-500 space-y-1">
                <span className="flex items-center"><Truck className="h-4 w-4 mr-2" /> Local Delivery</span>
                <span className="flex items-center"><ShieldCheck className="h-4 w-4 mr-2" /> 7-Day Returns</span>
              </div>
            </div>

            <button 
              onClick={() => onAddToCart(book)}
              disabled={book.quantity === 0}
              className="w-full bg-indigo-600 text-white text-xl font-bold py-5 rounded-2xl shadow-xl shadow-indigo-100 hover:bg-indigo-700 hover:scale-[1.02] active:scale-95 disabled:bg-gray-300 transition-all flex items-center justify-center space-x-3"
            >
              <ShoppingCart className="h-6 w-6" />
              <span>{book.quantity > 0 ? 'Add to Cart' : 'Out of Stock'}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-white border border-gray-100 rounded-2xl flex items-center space-x-3">
              <div className="bg-indigo-50 p-2 rounded-lg text-indigo-600">
                <Truck className="h-5 w-5" />
              </div>
              <div>
                <p className="font-bold text-gray-900 text-sm">Nationwide</p>
                <p className="text-xs text-gray-500">Shipping across Pakistan</p>
              </div>
            </div>
            <div className="p-4 bg-white border border-gray-100 rounded-2xl flex items-center space-x-3">
              <div className="bg-emerald-50 p-2 rounded-lg text-emerald-600">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="font-bold text-gray-900 text-sm">Authentic Copy</p>
                <p className="text-xs text-gray-500">100% Original</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default BookDetails;
