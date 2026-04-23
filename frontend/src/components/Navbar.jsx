import React, { useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { ThemeContext } from '../context/ThemeContext';
import { FilterContext } from '../context/FilterContext';
import { Sparkles, LogOut, User, Target, Moon, Sun, Search } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { searchTerm, setSearchTerm } = useContext(FilterContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="glass sticky top-0 z-50 px-6 py-4 shadow-sm border-b border-white/40"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-primary/10 p-2 rounded-xl group-hover:bg-primary/20 transition-colors">
            <Sparkles className="h-5 w-5 text-primary" />
          </div>
          <span className="text-xl font-black bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
            AI Skill Analyzer
          </span>
        </Link>
        
        {user && location.pathname === '/dashboard' && (
          <div className="flex-1 max-w-md mx-8 hidden md:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search skills, roles, roadmaps..."
                className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-gray-700 dark:text-gray-200"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        )}

        <div className="flex gap-4 items-center">
          {user ? (
            <>
              <Link to="/skills/input" className="text-gray-600 dark:text-gray-300 font-medium hover:text-primary dark:hover:text-primary-light transition-colors hidden sm:flex items-center gap-1.5">
                <Target className="h-4 w-4" /> Log Skills
              </Link>
              <Link to="/upload" className="text-gray-600 dark:text-gray-300 font-medium hover:text-primary dark:hover:text-primary-light transition-colors hidden sm:block">
                Upload Resume
              </Link>
              <Link to="/dashboard" className="text-primary font-bold hover:text-primary-light transition-colors mr-2">
                Dashboard
              </Link>
              <div className="w-px h-6 bg-gray-200 dark:bg-gray-700 mx-1 hidden sm:block"></div>
              
              <div className="hidden sm:flex items-center gap-2 bg-white dark:bg-gray-800 px-3 py-1.5 rounded-full border border-gray-100 dark:border-gray-700 shadow-sm ml-1">
                <User className="h-4 w-4 text-gray-400" />
                <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">{user.name}</span>
              </div>
              <button 
                onClick={handleLogout}
                className="bg-gray-100 hover:bg-red-50 dark:bg-gray-800 dark:hover:bg-red-900/30 text-gray-600 dark:text-gray-300 hover:text-red-500 p-2 rounded-full transition-all"
                title="Logout"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-600 dark:text-gray-300 font-bold hover:text-primary dark:hover:text-primary transition-colors">
                Log In
              </Link>
              <Link 
                to="/register" 
                className="bg-primary hover:bg-primary-light text-white px-6 py-2.5 rounded-full text-sm font-bold transition-all shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-0.5 transform"
              >
                Sign Up Free
              </Link>
            </>
          )}

          {/* GLOBAL THEME TOGGLE: Accessible everywhere */}
          <div className="w-px h-6 bg-gray-200 dark:bg-gray-700 mx-1 ml-2"></div>
          <button onClick={toggleTheme} className="p-2 text-gray-500 hover:text-primary dark:text-gray-400 dark:hover:text-primary transition-colors" title="Toggle Theme">
            {theme === 'dark' ? <Sun className="h-5 w-5"/> : <Moon className="h-5 w-5"/>}
          </button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
