
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, ShoppingCart, Info, LayoutGrid, List } from 'lucide-react';
import { api } from '../services/mockApi';
import { Book } from '../types';
import { CATEGORIES } from '../constants';
import { Link } from 'react-router-dom';

interface BrowseProps {
  onAddToCart: (book: Book) => void;
}

const Browse: React.FC<BrowseProps> = ({ onAddToCart }) => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  useEffect(() => {
    setLoading(true);
    api.getBooks().then(res => {
      setBooks(res);
      setLoading(false);
    });
  }, []);

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          book.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || book.category === selectedCategory;
    const matchesPrice = book.price >= priceRange[0] && book.price <= priceRange[1];
    return matchesSearch && matchesCategory && matchesPrice;
  });

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
    >
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Discover Your Next Read</h1>
        <p className="text-gray-500">Explore our vast collection of titles available for delivery across Pakistan.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <aside className="w-full lg:w-72 space-y-8">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold mb-6 flex items-center">
              <Filter className="mr-2 h-5 w-5 text-indigo-600" /> Filters
            </h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Categories</label>
                <div className="space-y-2">
                  <button 
                    onClick={() => setSelectedCategory('All')}
                    className={`w-full text-left px-4 py-2 rounded-xl text-sm transition-colors ${selectedCategory === 'All' ? 'bg-indigo-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                  >
                    All Categories
                  </button>
                  {CATEGORIES.map(cat => (
                    <button 
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`w-full text-left px-4 py-2 rounded-xl text-sm transition-colors ${selectedCategory === cat ? 'bg-indigo-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Price Range (RS)</label>
                <input 
                  type="range" 
                  min="0" 
                  max="5000" 
                  step="100"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
                <div className="flex justify-between mt-2 text-sm font-medium text-gray-600">
                  <span>RS. 0</span>
                  <span>Up to RS. {priceRange[1]}</span>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Search and Grid */}
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input 
                type="text"
                placeholder="Search by title or author..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-100 shadow-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
              />
            </div>
            <div className="flex bg-white p-1 rounded-2xl border border-gray-100 shadow-sm">
              <button 
                onClick={() => setViewMode('grid')}
                className={`p-3 rounded-xl transition-all ${viewMode === 'grid' ? 'bg-indigo-600 text-white shadow-md' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <LayoutGrid className="h-5 w-5" />
              </button>
              <button 
                onClick={() => setViewMode('list')}
                className={`p-3 rounded-xl transition-all ${viewMode === 'list' ? 'bg-indigo-600 text-white shadow-md' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <List className="h-5 w-5" />
              </button>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="bg-gray-100 animate-pulse h-80 rounded-3xl"></div>
              ))}
            </div>
          ) : filteredBooks.length > 0 ? (
            <div className={viewMode === 'grid' ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8" : "space-y-6"}>
              <AnimatePresence>
                {filteredBooks.map((book) => (
                  <motion.div
                    key={book.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className={`bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 ${viewMode === 'list' ? 'flex flex-row p-4' : 'flex flex-col'}`}
                  >
                    <div className={`${viewMode === 'list' ? 'w-48 h-64' : 'aspect-[3/4]'} overflow-hidden rounded-2xl flex-shrink-0`}>
                      <img src={book.image} alt={book.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" />
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">{book.category}</span>
                        {book.quantity < 5 && book.quantity > 0 && (
                          <span className="text-xs font-bold text-red-500">Only {book.quantity} left!</span>
                        )}
                        {book.quantity === 0 && (
                          <span className="text-xs font-bold text-gray-400 uppercase">Out of Stock</span>
                        )}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-indigo-600 transition-colors">{book.title}</h3>
                      <p className="text-gray-500 mb-4">{book.author}</p>
                      
                      {viewMode === 'list' && <p className="text-gray-600 text-sm mb-6 flex-1 line-clamp-3">{book.description}</p>}
                      
                      <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between">
                        <span className="text-2xl font-black text-gray-900">RS. {book.price.toLocaleString()}</span>
                        <div className="flex gap-2">
                          <Link to={`/book/${book.id}`} className="p-3 text-gray-500 hover:bg-gray-50 rounded-xl transition-colors">
                            <Info className="h-5 w-5" />
                          </Link>
                          <button 
                            onClick={() => onAddToCart(book)}
                            disabled={book.quantity === 0}
                            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-300 text-white px-5 py-3 rounded-2xl font-bold shadow-lg shadow-indigo-200 transition-all hover:scale-105 active:scale-95"
                          >
                            <ShoppingCart className="h-5 w-5" />
                            <span className="hidden sm:inline">Add</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-200">
              <Search className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900">No books found</h3>
              <p className="text-gray-500">Try adjusting your search filters or clear all filters.</p>
              <button 
                onClick={() => { setSearchTerm(''); setSelectedCategory('All'); setPriceRange([0, 5000]); }}
                className="mt-6 text-indigo-600 font-bold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default Browse;
