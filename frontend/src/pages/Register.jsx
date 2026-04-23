import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { UserPlus, ArrowRight, Zap, Target, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';

const Register = () => {
  const [name, setName] = useState('');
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
      const { data } = await axios.post('http://localhost:5000/auth/register', { name, email, password });
      login(data);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row-reverse min-h-[85vh] rounded-3xl overflow-hidden shadow-2xl shadow-primary/10 border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 my-8 max-w-6xl mx-auto">
      
      {/* Right Brand Content Panel (Reversed for symmetry) */}
      <div className="lg:w-5/12 bg-gradient-to-br from-[#10B981] to-[#047857] p-10 lg:p-14 text-white flex flex-col justify-between relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -ml-20 -mt-20"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-black/10 rounded-full blur-3xl -mr-20 -mb-20"></div>
        
        <div className="relative z-10">
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}>
            <h2 className="text-4xl font-black mb-4 leading-tight">Unlock Your Potential.</h2>
            <p className="text-white/80 font-medium text-lg mb-10 leading-relaxed">
              Join thousands of developers utilizing AI to decode their raw capabilities and accelerate their career trajectories.
            </p>
          </motion.div>

          <div className="space-y-6">
            <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="flex items-start gap-4">
              <div className="bg-white/20 p-2 rounded-lg mt-1"><Target className="w-5 h-5 text-white" /></div>
              <div>
                <h4 className="font-bold text-lg">Identify Your Strengths</h4>
                <p className="text-white/70 text-sm mt-1">We parse your skillset to highlight your most definitive professional superpowers.</p>
              </div>
            </motion.div>
            
            <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.3 }} className="flex items-start gap-4">
              <div className="bg-white/20 p-2 rounded-lg mt-1"><BookOpen className="w-5 h-5 text-white" /></div>
              <div>
                <h4 className="font-bold text-lg">Actionable Roadmaps</h4>
                <p className="text-white/70 text-sm mt-1">Get precise course recommendations to bridge the gap between you and your dream role.</p>
              </div>
            </motion.div>

            <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.4 }} className="flex items-start gap-4">
              <div className="bg-white/20 p-2 rounded-lg mt-1"><Zap className="w-5 h-5 text-white" /></div>
              <div>
                <h4 className="font-bold text-lg">Instant Extraction</h4>
                <p className="text-white/70 text-sm mt-1">NLP-powered resume parsing reads your PDF/DOCX files instantly.</p>
              </div>
            </motion.div>
          </div>
        </div>
        
        <div className="relative z-10 text-white/50 text-xs font-bold uppercase tracking-widest mt-12 lg:mt-0">
          AI Analysis System v2.0
        </div>
      </div>

      {/* Left Registration Form Panel */}
      <div className="lg:w-7/12 p-10 lg:p-16 flex items-center justify-center bg-gray-50 dark:bg-gray-900/50 flex-col">
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
          className="w-full max-w-md"
        >
          <div className="mb-10">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 dark:from-green-500/10 dark:to-emerald-500/10 mb-6 shadow-inner">
              <UserPlus className="h-7 w-7 text-green-600 dark:text-green-500" />
            </div>
            <h2 className="text-4xl font-black text-gray-800 dark:text-gray-100 tracking-tight">Create Account</h2>
            <p className="text-gray-500 dark:text-gray-400 mt-3 font-medium text-lg">Begin your data-driven career analysis.</p>
          </div>

          {error && <motion.div initial={{opacity:0}} animate={{opacity:1}} className="bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 p-4 rounded-xl text-sm font-semibold mb-6 border border-red-100 dark:border-red-800/50 shadow-sm">{error}</motion.div>}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 ml-1">Full Name</label>
              <input 
                type="text" required
                className="w-full px-5 py-4 bg-white dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-4 focus:ring-green-500/10 focus:border-green-500 dark:text-gray-100 transition-all font-medium shadow-sm"
                value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 ml-1">Email Address</label>
              <input 
                type="email" required
                className="w-full px-5 py-4 bg-white dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-4 focus:ring-green-500/10 focus:border-green-500 dark:text-gray-100 transition-all font-medium shadow-sm"
                value={email} onChange={(e) => setEmail(e.target.value)} placeholder="hello@developer.com"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 ml-1">Password</label>
              <input 
                type="password" required minLength="6"
                className="w-full px-5 py-4 bg-white dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-4 focus:ring-green-500/10 focus:border-green-500 dark:text-gray-100 transition-all font-medium shadow-sm"
                value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••"
              />
            </div>
            <motion.button 
              whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}
              type="submit" disabled={loading}
              className="w-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-black dark:hover:bg-gray-100 font-black tracking-wide py-4 rounded-xl transition-all shadow-xl hover:shadow-2xl flex justify-center items-center gap-2 mt-4 disabled:opacity-70 text-lg group"
            >
              {loading ? 'Creating Account...' : (
                <>Join the Platform <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></>
              )}
            </motion.button>
          </form>

          <div className="mt-10 pt-8 border-t border-gray-200 dark:border-gray-800 text-center">
            <p className="text-gray-500 dark:text-gray-400 font-medium">
              Already have an account?{' '}
              <Link to="/login" className="text-green-600 dark:text-green-500 hover:text-green-700 font-bold ml-1 transition-colors">
                Sign in here
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Register;
