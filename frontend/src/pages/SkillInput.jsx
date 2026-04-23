import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Target, Plus, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const SkillInput = () => {
  const [skills, setSkills] = useState([{ skill: '', proficiency: 50 }]);
  const [loading, setLoading] = useState(false);
  
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleAddSkill = () => {
    setSkills([...skills, { skill: '', proficiency: 50 }]);
  };

  const handleRemoveSkill = (index) => {
    const updated = [...skills];
    updated.splice(index, 1);
    setSkills(updated);
  };

  const handleChange = (index, field, value) => {
    const updated = [...skills];
    updated[index][field] = value;
    setSkills(updated);
  };

  const handleSubmit = async () => {
    const validSkills = skills.filter(s => s.skill.trim() !== '');
    if (validSkills.length === 0) return;

    setLoading(true);
    try {
      await axios.post('http://localhost:5000/skills/input', { skills: validSkills }, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      alert('Error saving skills');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div initial={{opacity:0}} animate={{opacity:1}} className="max-w-3xl mx-auto py-10">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-black text-gray-800 dark:text-gray-100 tracking-tight">Track Your Tech Stack</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-3 font-medium text-lg">Input your skills manually to get personalized career roadmaps without uploading a resume.</p>
      </div>

      <div className="card glass dark:bg-gray-800/80 dark:border-gray-700 relative overflow-hidden p-8">
        <div className="space-y-6">
          <AnimatePresence>
            {skills.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="flex flex-col md:flex-row gap-4 items-end bg-white/50 dark:bg-gray-900/50 p-5 rounded-2xl border border-gray-100 dark:border-gray-700"
              >
                <div className="w-full md:w-1/2">
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 ml-1">Skill Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-4 focus:ring-primary/20 dark:text-gray-100 transition-all font-medium"
                    placeholder="e.g. React, Python, Docker"
                    value={item.skill}
                    onChange={(e) => handleChange(index, 'skill', e.target.value)}
                  />
                </div>
                <div className="w-full md:w-5/12">
                  <label className="flex justify-between text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 ml-1">
                    <span>Proficiency</span>
                    <span className="text-primary">{item.proficiency}%</span>
                  </label>
                  <input 
                    type="range" min="0" max="100" step="5"
                    className="w-full accent-primary h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer"
                    value={item.proficiency}
                    onChange={(e) => handleChange(index, 'proficiency', parseInt(e.target.value))}
                  />
                </div>
                <div className="w-full md:w-auto flex justify-end pb-1 pb-md-0">
                  <button 
                    onClick={() => handleRemoveSkill(index)}
                    disabled={skills.length === 1}
                    className="p-3 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-xl transition-all disabled:opacity-30"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center mt-8 pt-6 border-t border-gray-100 gap-4">
          <button 
            onClick={handleAddSkill}
            className="flex items-center gap-2 text-primary font-bold hover:bg-primary/10 px-5 py-2.5 rounded-xl transition-all"
          >
            <Plus className="h-5 w-5" /> Add Another Skill
          </button>
          
          <motion.button 
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            onClick={handleSubmit} disabled={loading}
            className="bg-gray-800 hover:bg-black text-white font-bold px-8 py-3.5 rounded-xl transition-all shadow-xl shadow-gray-400/30 flex items-center gap-2 w-full sm:w-auto justify-center"
          >
            {loading ? 'Processing...' : (
              <><Target className="h-5 w-5" /> Analyze My Profile</>
            )}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default SkillInput;
