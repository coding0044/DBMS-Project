
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, Mail, ArrowLeft, ArrowRight, BookOpen, AlertCircle, Loader2, LayoutDashboard, Eye, EyeOff } from 'lucide-react';
import { api } from '../services/mockApi';
import { User } from '../types';

interface LoginProps {
  onLoginSuccess: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('faraz.maju@gmail.com');
  const [password, setPassword] = useState('Ghanghro2024');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isAlreadyLoggedIn, setIsAlreadyLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = api.getCurrentUser();
    if (currentUser && currentUser.role === 'admin') {
      setIsAlreadyLoggedIn(true);
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const user = await api.login(email, password);
      onLoginSuccess(user);
      navigate('/admin/dashboard');
    } catch (err) {
      setError('Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-indigo-50 flex items-center justify-center px-4 py-20 relative overflow-hidden">
      {/* Back to Home Button */}
      <Link 
        to="/" 
        className="absolute top-8 left-8 flex items-center space-x-2 text-gray-500 hover:text-indigo-600 font-bold transition-colors z-20 bg-white/50 backdrop-blur px-4 py-2 rounded-xl border border-white shadow-sm"
      >
        <ArrowLeft className="h-5 w-5" />
        <span>Back to Store</span>
      </Link>

      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-200 rounded-full blur-3xl opacity-50 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-200 rounded-full blur-3xl opacity-50 translate-x-1/2 translate-y-1/2"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full glass p-10 rounded-[40px] shadow-2xl relative z-10 border border-white"
      >
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center p-3 bg-indigo-600 rounded-2xl mb-6 shadow-lg shadow-indigo-200">
            <BookOpen className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-3xl font-black text-gray-900 mb-2">Admin Portal</h2>
          <p className="text-gray-500 font-medium">Sign in to manage your bookstore ecosystem</p>
        </div>

        {isAlreadyLoggedIn ? (
          <div className="text-center py-6">
            <p className="text-gray-600 mb-8 font-medium">You are currently signed in as administrator.</p>
            <button 
              onClick={() => navigate('/admin/dashboard')}
              className="w-full bg-indigo-600 text-white py-5 rounded-2xl text-lg font-bold shadow-xl shadow-indigo-100 hover:bg-indigo-700 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center group"
            >
              <LayoutDashboard className="mr-2 h-6 w-6" />
              <span>Go to Dashboard</span>
            </button>
            <button 
              onClick={() => { api.logout(); setIsAlreadyLoggedIn(false); }}
              className="mt-4 text-gray-400 font-bold hover:text-red-500 transition-colors"
            >
              Sign out and change account
            </button>
          </div>
        ) : (
          <>
            {error && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="mb-6 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center space-x-3 text-red-600"
              >
                <AlertCircle className="h-5 w-5 flex-shrink-0" />
                <p className="text-sm font-semibold">{error}</p>
              </motion.div>
            )}

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 px-1">Email Address</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-100 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all font-medium"
                    placeholder="admin@bookwords.app"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 px-1">Password</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
                  <input 
                    type={showPassword ? "text" : "password"} 
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-12 pr-12 py-4 rounded-2xl border border-gray-100 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all font-medium"
                    placeholder="••••••••"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-indigo-600 transition-colors p-1"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm px-1">
                <label className="flex items-center space-x-2 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer" />
                  <span className="text-gray-500 font-medium group-hover:text-gray-700">Remember me</span>
                </label>
                <button type="button" className="text-indigo-600 font-bold hover:text-indigo-700">Forgot Password?</button>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-indigo-600 text-white py-5 rounded-2xl text-lg font-bold shadow-xl shadow-indigo-100 hover:bg-indigo-700 hover:scale-[1.02] active:scale-95 disabled:bg-indigo-300 transition-all flex items-center justify-center group"
              >
                {loading ? (
                  <Loader2 className="h-6 w-6 animate-spin" />
                ) : (
                  <>
                    Login to Dashboard
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </>
        )}

        <p className="mt-8 text-center text-gray-400 font-medium text-sm">
          Don't have an admin account? <br />
          <button className="text-indigo-600 font-bold hover:underline mt-1">Contact your manager</button>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
