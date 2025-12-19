
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, PieChart, Pie, Cell 
} from 'recharts';
import { 
  BookText, 
  ShoppingCart, 
  Users, 
  DollarSign, 
  ArrowUpRight, 
  ArrowDownRight,
  ChevronRight
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { api } from '../services/mockApi';
import { Book, Order } from '../types';

const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState({
    books: 0,
    orders: 0,
    users: 42,
    revenue: 0
  });
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);

  useEffect(() => {
    const loadStats = async () => {
      const books = await api.getBooks();
      const orders = await api.getOrders();
      const revenue = orders.reduce((acc, o) => acc + o.totalPrice, 0);
      
      setStats({
        books: books.length,
        orders: orders.length,
        users: 128,
        revenue: revenue
      });
      setRecentOrders(orders.slice(0, 5));
    };
    loadStats();
  }, []);

  const data = [
    { name: 'Mon', sales: 40000 },
    { name: 'Tue', sales: 30000 },
    { name: 'Wed', sales: 20000 },
    { name: 'Thu', sales: 27800 },
    { name: 'Fri', sales: 18900 },
    { name: 'Sat', sales: 23900 },
    { name: 'Sun', sales: 34900 },
  ];

  const pieData = [
    { name: 'Fiction', value: 400 },
    { name: 'Non-Fiction', value: 300 },
    { name: 'Sci-Fi', value: 300 },
    { name: 'Others', value: 200 },
  ];
  const COLORS = ['#4F46E5', '#F59E0B', '#10B981', '#6366F1'];

  const StatCard = ({ title, value, icon: Icon, trend, color }: any) => (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-100"
    >
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-2xl ${color}`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
        <div className={`flex items-center space-x-1 text-sm font-bold ${trend >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
          <span>{trend >= 0 ? '+' : ''}{trend}%</span>
          {trend >= 0 ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
        </div>
      </div>
      <h3 className="text-gray-400 font-bold uppercase tracking-wider text-xs">{title}</h3>
      <p className="text-3xl font-black text-gray-900 mt-1">{value}</p>
    </motion.div>
  );

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <main className="flex-1 ml-64 p-8">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-black text-gray-900">Dashboard Overview</h1>
            <p className="text-gray-500 mt-1 font-medium">Welcome back, Admin! Business is growing in Pakistan.</p>
          </div>
          <div className="flex space-x-4">
            <button className="bg-white text-gray-700 px-5 py-3 rounded-xl font-bold border border-gray-200 hover:bg-gray-50 transition-colors">Export Data</button>
            <button className="bg-indigo-600 text-white px-5 py-3 rounded-xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all">Today's Report</button>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <StatCard title="Total Books" value={stats.books} icon={BookText} trend={12} color="bg-indigo-600" />
          <StatCard title="Total Orders" value={stats.orders} icon={ShoppingCart} trend={8} color="bg-amber-500" />
          <StatCard title="Total Users" value={stats.users} icon={Users} trend={24} color="bg-emerald-500" />
          <StatCard title="Revenue" value={`RS. ${stats.revenue.toLocaleString()}`} icon={DollarSign} trend={-3} color="bg-indigo-400" />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
          <div className="lg:col-span-2 bg-white p-8 rounded-[40px] shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold text-gray-900">Sales Analytics (RS)</h3>
              <select className="bg-gray-50 border-none rounded-xl text-sm font-bold text-gray-500 px-4 py-2 outline-none">
                <option>Last 7 Days</option>
                <option>Last Month</option>
              </select>
            </div>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                  <Tooltip 
                    formatter={(value: number) => `RS. ${value.toLocaleString()}`}
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  />
                  <Area type="monotone" dataKey="sales" stroke="#4F46E5" strokeWidth={4} fillOpacity={1} fill="url(#colorSales)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-8">Category Mix</h3>
            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-6 space-y-3">
              {pieData.map((item, i) => (
                <div key={item.name} className="flex justify-between items-center">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full" style={{backgroundColor: COLORS[i]}}></div>
                    <span className="text-sm font-bold text-gray-600">{item.name}</span>
                  </div>
                  <span className="text-sm font-black text-gray-900">{Math.floor(item.value / 12)}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Orders Table */}
        <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-8 border-b border-gray-50 flex justify-between items-center">
            <h3 className="text-xl font-bold text-gray-900">Recent Orders</h3>
            <button className="text-indigo-600 font-bold text-sm hover:underline flex items-center">
              View All Orders <ChevronRight className="h-4 w-4 ml-1" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50 text-gray-400 text-xs font-bold uppercase tracking-widest">
                  <th className="px-8 py-4">Order ID</th>
                  <th className="px-8 py-4">Customer</th>
                  <th className="px-8 py-4">Total Amount</th>
                  <th className="px-8 py-4">Status</th>
                  <th className="px-8 py-4">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50 transition-colors cursor-pointer group">
                    <td className="px-8 py-5 font-bold text-indigo-600">{order.id}</td>
                    <td className="px-8 py-5 font-bold text-gray-900">{order.userName}</td>
                    <td className="px-8 py-5 font-black text-gray-900">RS. {order.totalPrice.toLocaleString()}</td>
                    <td className="px-8 py-5">
                      <span className={`px-4 py-1.5 rounded-full text-xs font-bold ${
                        order.status === 'Delivered' ? 'bg-emerald-50 text-emerald-600' : 
                        order.status === 'Pending' ? 'bg-amber-50 text-amber-600' : 'bg-indigo-50 text-indigo-600'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-gray-400 font-medium">{new Date(order.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
