
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ClipboardList, CheckCircle, Package, Truck, Search, Loader2, ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { api } from '../services/mockApi';
import { Order, OrderStatus } from '../types';

const AdminOrders: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    setLoading(true);
    const res = await api.getOrders();
    setOrders(res);
    setLoading(false);
  };

  const handleStatusUpdate = async (id: string, status: OrderStatus) => {
    await api.updateOrderStatus(id, status);
    loadOrders();
  };

  const filteredOrders = orders.filter(o => 
    o.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
    o.userName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <main className="flex-1 ml-64 p-8">
        <header className="mb-10">
          <div className="flex items-center space-x-2 text-indigo-600 mb-2">
            <ChevronLeft className="h-4 w-4" />
            <Link to="/admin/dashboard" className="text-sm font-bold hover:underline">Back to Dashboard</Link>
          </div>
          <h1 className="text-3xl font-black text-gray-900">Orders Processing</h1>
          <p className="text-gray-500 font-medium">Track and manage customer orders efficiently across Pakistan.</p>
        </header>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 mb-8">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search by ID or Customer..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-100 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 outline-none transition-all"
            />
          </div>
        </div>

        <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 overflow-hidden">
          {loading ? (
            <div className="p-20 text-center"><Loader2 className="h-10 w-10 animate-spin mx-auto text-indigo-600" /></div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-gray-400 text-xs font-bold uppercase tracking-widest border-b border-gray-100">
                  <tr>
                    <th className="px-8 py-5">Order ID</th>
                    <th className="px-8 py-5">Customer</th>
                    <th className="px-8 py-5">Items</th>
                    <th className="px-8 py-5">Total</th>
                    <th className="px-8 py-5">Status</th>
                    <th className="px-8 py-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filteredOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-8 py-6 font-bold text-indigo-600">{order.id}</td>
                      <td className="px-8 py-6 font-bold text-gray-900">{order.userName}</td>
                      <td className="px-8 py-6">
                        <div className="text-sm text-gray-600 font-medium">
                          {order.items.map(item => `${item.quantity}x ${item.title}`).join(', ')}
                        </div>
                      </td>
                      <td className="px-8 py-6 font-black text-gray-900">RS. {order.totalPrice.toLocaleString()}</td>
                      <td className="px-8 py-6">
                        <span className={`px-4 py-1.5 rounded-full text-xs font-bold ${
                          order.status === OrderStatus.DELIVERED ? 'bg-emerald-50 text-emerald-600' : 
                          order.status === OrderStatus.PENDING ? 'bg-amber-50 text-amber-600' : 'bg-indigo-50 text-indigo-600'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <div className="flex justify-end space-x-2">
                          {order.status === OrderStatus.PENDING && (
                            <button 
                              onClick={() => handleStatusUpdate(order.id, OrderStatus.APPROVED)}
                              className="p-2 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
                              title="Approve Order"
                            >
                              <CheckCircle className="h-5 w-5" />
                            </button>
                          )}
                          {order.status === OrderStatus.APPROVED && (
                            <button 
                              onClick={() => handleStatusUpdate(order.id, OrderStatus.DELIVERED)}
                              className="p-2 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-600 hover:text-white transition-all shadow-sm"
                              title="Mark as Delivered"
                            >
                              <Truck className="h-5 w-5" />
                            </button>
                          )}
                          <button className="p-2 text-gray-400 hover:text-gray-900 transition-colors">
                            <ClipboardList className="h-5 w-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminOrders;
