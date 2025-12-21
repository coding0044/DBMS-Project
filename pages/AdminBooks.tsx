
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, Edit2, Trash2, Eye, X, Loader2, AlertCircle, ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { api } from '../services/mockApi';
import { Book } from '../types';
import { CATEGORIES } from '../constants';

const AdminBooks: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [formData, setFormData] = useState<Partial<Book>>({
    title: '', author: '', category: CATEGORIES[0], price: 0, quantity: 0, description: '', image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400&h=600'
  });

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    setLoading(true);
    const res = await api.getBooks();
    setBooks(res);
    setLoading(false);
  };

  const handleOpenAdd = () => {
    setEditingBook(null);
    setFormData({
      title: '', author: '', category: CATEGORIES[0], price: 0, quantity: 0, description: '', image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400&h=600'
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (book: Book) => {
    setEditingBook(book);
    setFormData(book);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      await api.deleteBook(id);
      loadBooks();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingBook) {
      await api.updateBook(editingBook.id, formData);
    } else {
      await api.createBook(formData as any);
    }
    setIsModalOpen(false);
    loadBooks();
  };

  const filteredBooks = books.filter(b => 
    b.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    b.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <main className="flex-1 ml-64 p-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center space-x-2 text-indigo-600 mb-2">
              <ChevronLeft className="h-4 w-4" />
              <Link to="/admin/dashboard" className="text-sm font-bold hover:underline">Back to Dashboard</Link>
            </div>
            <h1 className="text-3xl font-black text-gray-900">Manage Books</h1>
            <p className="text-gray-500 font-medium">Add, edit, and track your library collection.</p>
          </div>
          <button 
            onClick={handleOpenAdd}
            className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all flex items-center space-x-2"
          >
            <Plus className="h-5 w-5" />
            <span>Add New Book</span>
          </button>
        </header>

        {/* Table Controls */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search books..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-100 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
            />
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-400 font-bold uppercase tracking-widest">
            <span>Sorted by:</span>
            <select className="bg-transparent text-gray-900 border-none outline-none cursor-pointer">
              <option>Newest First</option>
              <option>Price: Low to High</option>
              <option>Stock: High to Low</option>
            </select>
          </div>
        </div>

        {/* Books Table */}
        <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 overflow-hidden">
          {loading ? (
            <div className="p-20 flex flex-col items-center justify-center text-gray-400">
              <Loader2 className="h-10 w-10 animate-spin mb-4 text-indigo-600" />
              <p className="font-bold">Syncing Collection...</p>
            </div>
          ) : filteredBooks.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-gray-400 text-xs font-bold uppercase tracking-widest border-b border-gray-100">
                  <tr>
                    <th className="px-8 py-5">Book Details</th>
                    <th className="px-8 py-5">Category</th>
                    <th className="px-8 py-5">Stock</th>
                    <th className="px-8 py-5">Price</th>
                    <th className="px-8 py-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filteredBooks.map((book) => (
                    <tr key={book.id} className="hover:bg-indigo-50/30 transition-colors group">
                      <td className="px-8 py-6">
                        <div className="flex items-center space-x-4">
                          <img src={book.image} className="w-12 h-16 rounded-lg object-cover shadow-sm" alt="" />
                          <div>
                            <p className="font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">{book.title}</p>
                            <p className="text-sm text-gray-500 font-medium">by {book.author}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-lg text-xs font-bold">{book.category}</span>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center space-x-2">
                          <div className={`w-2 h-2 rounded-full ${book.quantity > 10 ? 'bg-emerald-500' : book.quantity > 0 ? 'bg-amber-500' : 'bg-rose-500'}`}></div>
                          <span className="font-bold text-gray-700">{book.quantity} Units</span>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className="font-black text-gray-900">RS. {book.price.toLocaleString()}</span>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex justify-end space-x-2">
                          <button className="p-2 text-gray-400 hover:text-indigo-600 transition-colors"><Eye className="h-5 w-5" /></button>
                          <button onClick={() => handleOpenEdit(book)} className="p-2 text-gray-400 hover:text-indigo-600 transition-colors"><Edit2 className="h-5 w-5" /></button>
                          <button onClick={() => handleDelete(book.id)} className="p-2 text-gray-400 hover:text-rose-600 transition-colors"><Trash2 className="h-5 w-5" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-20 text-center">
              <AlertCircle className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900">No books found</h3>
              <p className="text-gray-500">Add some books to your library to get started.</p>
            </div>
          )}
        </div>
      </main>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm"
            ></motion.div>
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-[40px] shadow-2xl w-full max-w-2xl relative z-10 overflow-hidden"
            >
              <div className="p-8 border-b border-gray-100 flex justify-between items-center bg-indigo-50">
                <h3 className="text-2xl font-black text-indigo-900">{editingBook ? 'Edit Book' : 'Add New Book'}</h3>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-indigo-100 rounded-full text-indigo-400 transition-colors">
                  <X className="h-6 w-6" />
                </button>
              </div>
              <form onSubmit={handleSubmit} className="p-10 space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="col-span-2">
                    <label className="block text-sm font-bold text-gray-700 mb-2">Book Title</label>
                    <input 
                      required
                      value={formData.title}
                      onChange={e => setFormData({...formData, title: e.target.value})}
                      className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-indigo-500 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Author</label>
                    <input 
                      required
                      value={formData.author}
                      onChange={e => setFormData({...formData, author: e.target.value})}
                      className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-indigo-500 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Category</label>
                    <select 
                      value={formData.category}
                      onChange={e => setFormData({...formData, category: e.target.value})}
                      className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-indigo-500 outline-none transition-all"
                    >
                      {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Price (RS)</label>
                    <input 
                      type="number" required
                      value={formData.price}
                      onChange={e => setFormData({...formData, price: parseInt(e.target.value)})}
                      className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-indigo-500 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Quantity</label>
                    <input 
                      type="number" required
                      value={formData.quantity}
                      onChange={e => setFormData({...formData, quantity: parseInt(e.target.value)})}
                      className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-indigo-500 outline-none transition-all"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-bold text-gray-700 mb-2">Image URL</label>
                    <input 
                      required
                      value={formData.image}
                      onChange={e => setFormData({...formData, image: e.target.value})}
                      className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-indigo-500 outline-none transition-all"
                      placeholder="https://images.unsplash.com/..."
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
                    <textarea 
                      rows={3}
                      value={formData.description}
                      onChange={e => setFormData({...formData, description: e.target.value})}
                      className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-indigo-500 outline-none transition-all"
                    ></textarea>
                  </div>
                </div>
                <button type="submit" className="w-full bg-indigo-600 text-white py-4 rounded-2xl text-lg font-bold hover:bg-indigo-700 shadow-xl transition-all shadow-indigo-100">
                  {editingBook ? 'Update Book' : 'Add to Collection'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminBooks;
