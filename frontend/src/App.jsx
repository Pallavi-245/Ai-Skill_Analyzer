import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { FilterProvider } from './context/FilterContext';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import SkillInput from './pages/SkillInput';
import Upload from './pages/Upload';
import Dashboard from './pages/Dashboard';

const ProtectedRoute = ({ children }) => {
  const { user } = React.useContext(AuthContext);
  return user ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <FilterProvider>
          <Router>
            <div className="min-h-screen flex flex-col relative overflow-hidden transition-colors duration-500 bg-gray-50 text-gray-800 dark:bg-[#0B0F19] dark:text-gray-200 selection:bg-primary/30">
            {/* Elegant Ambient Mesh Gradients */}
            <div className="fixed top-[-15%] left-[-10%] w-[60%] h-[60%] rounded-full bg-gradient-to-br from-primary/10 to-transparent dark:from-primary/10 dark:to-blue-900/10 blur-[150px] pointer-events-none -z-10 transition-all duration-700"></div>
            <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-gradient-to-tl from-teal-500/10 to-transparent dark:from-indigo-600/15 dark:to-transparent blur-[130px] pointer-events-none -z-10 transition-all duration-700"></div>
            
            <Navbar />
            <main className="flex-grow container mx-auto px-4 py-8 max-w-7xl z-10">
              <Routes>
                <Route path="/" element={<Navigate to="/dashboard" />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/skills/input" element={<ProtectedRoute><SkillInput /></ProtectedRoute>} />
                <Route path="/upload" element={<ProtectedRoute><Upload /></ProtectedRoute>} />
                <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              </Routes>
            </main>
          </div>
          </Router>
        </FilterProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
