import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { LogIn, ArrowRight, BarChart2, Shield, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const { data } = await axios.post('http://localhost:5000/auth/login', { email, password });
      login(data);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-[85vh] rounded-3xl overflow-hidden shadow-2xl shadow-primary/10 border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 my-8 max-w-6xl mx-auto">
      
      {/* Left Brand Content Panel */}
      <div className="lg:w-5/12 bg-gradient-to-br from-primary to-[#ff5e2e] p-10 lg:p-14 text-white flex flex-col justify-between relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-black/10 rounded-full blur-3xl -ml-20 -mb-20"></div>
        
        <div className="relative z-10">
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}>
            <h2 className="text-4xl font-black mb-4 leading-tight">Map Your Tech DNA.</h2>
            <p className="text-white/80 font-medium text-lg mb-10 leading-relaxed">
              Upload your resume and let our advanced AI extract your exact skill footprint across multiple development domains.
            </p>
          </motion.div>

          <div className="space-y-6">
            <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="flex items-start gap-4">
              <div className="bg-white/20 p-2 rounded-lg mt-1"><BarChart2 className="w-5 h-5 text-white" /></div>
              <div>
                <h4 className="font-bold text-lg">Interactive Analytics</h4>
                <p className="text-white/70 text-sm mt-1">Stunning radar and pie charts map your exact domain proficiencies instantly.</p>
              </div>
            </motion.div>
            
            <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.3 }} className="flex items-start gap-4">
              <div className="bg-white/20 p-2 rounded-lg mt-1"><Zap className="w-5 h-5 text-white" /></div>
              <div>
                <h4 className="font-bold text-lg">AI Role Matching</h4>
                <p className="text-white/70 text-sm mt-1">Get automatically mapped to the tech roles that perfectly fit your natural strengths.</p>
              </div>
            </motion.div>

            <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.4 }} className="flex items-start gap-4">
              <div className="bg-white/20 p-2 rounded-lg mt-1"><Shield className="w-5 h-5 text-white" /></div>
              <div>
                <h4 className="font-bold text-lg">Secure & Private</h4>
                <p className="text-white/70 text-sm mt-1">Your data is stored securely. Resume parsing is strictly confidential.</p>
              </div>
            </motion.div>
          </div>
        </div>
        
        <div className="relative z-10 text-white/50 text-xs font-bold uppercase tracking-widest mt-12 lg:mt-0">
          AI Analysis System v2.0
        </div>
      </div>

      {/* Right Login Form Panel */}
      <div className="lg:w-7/12 p-10 lg:p-16 flex items-center justify-center bg-gray-50 dark:bg-gray-900/50">
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
          className="w-full max-w-md"
        >
          <div className="mb-10">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-primary-light/20 dark:from-primary/10 dark:to-primary-light/10 mb-6 shadow-inner">
              <LogIn className="h-7 w-7 text-primary" />
            </div>
            <h2 className="text-4xl font-black text-gray-800 dark:text-gray-100 tracking-tight">Welcome Back</h2>
            <p className="text-gray-500 dark:text-gray-400 mt-3 font-medium text-lg">Sign in to view your career analytics.</p>
          </div>

          {error && <motion.div initial={{opacity:0}} animate={{opacity:1}} className="bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 p-4 rounded-xl text-sm font-semibold mb-6 border border-red-100 dark:border-red-800/50 shadow-sm">{error}</motion.div>}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 ml-1">Email Address</label>
              <input 
                type="email" required
                className="w-full px-5 py-4 bg-white dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary dark:text-gray-100 transition-all font-medium shadow-sm"
                value={email} onChange={(e) => setEmail(e.target.value)} placeholder="hello@developer.com"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 ml-1">Password</label>
              <input 
                type="password" required
                className="w-full px-5 py-4 bg-white dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary dark:text-gray-100 transition-all font-medium shadow-sm"
                value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••"
              />
            </div>
            <motion.button 
              whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}
              type="submit" disabled={loading}
              className="w-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-black dark:hover:bg-gray-100 font-black tracking-wide py-4 rounded-xl transition-all shadow-xl hover:shadow-2xl flex justify-center items-center gap-2 mt-4 disabled:opacity-70 text-lg group"
            >
              {loading ? 'Authenticating...' : (
                <>Sign In Securely <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></>
              )}
            </motion.button>
          </form>

          <div className="mt-10 pt-8 border-t border-gray-200 dark:border-gray-800 text-center">
            <p className="text-gray-500 dark:text-gray-400 font-medium">
              Ready to start your journey?{' '}
              <Link to="/register" className="text-primary hover:text-primary-light font-bold ml-1 transition-colors">
                Create new account
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
