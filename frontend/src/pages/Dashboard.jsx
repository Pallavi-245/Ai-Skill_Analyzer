import React, { useState, useEffect, useContext, useRef } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { FilterContext } from '../context/FilterContext';
import { 
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip
} from 'recharts';
import { Target, Award, AlertTriangle, FileText, Code2, PlusCircle, User, Briefcase, Zap, BookOpen, BarChart2, X, Filter, ChevronDown, CheckCircle2, LayoutDashboard, Users, UploadCloud } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import CareerSimulator from '../components/CareerSimulator';
import LearningPlanner from '../components/LearningPlanner';
import MentorRecommendations from '../components/MentorRecommendations';

const PIE_COLORS = ['#FF7B54', '#10B981', '#F43F5E', '#3B82F6', '#8B5CF6'];

const Dashboard = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  
  const { user } = useContext(AuthContext);
  const { searchTerm, domainFilter, setDomainFilter, difficultyFilter, setDifficultyFilter, categoryFilter, setCategoryFilter } = useContext(FilterContext);
  
  const [progressData, setProgressData] = useState({ overallLearningProgress: 0, completedMilestones: [], customTasks: [], skillCompletionPercentage: 0 });

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/analysis/history', {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        setHistory(data);
      } catch (err) {
        setError('Error fetching dashboard data');
      } finally {
        setLoading(false);
      }
    };

    const fetchProgress = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/progress', {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        if (data) setProgressData(data);
      } catch (err) {
        console.error('Error fetching progress data', err);
      }
    };

    if (user) {
      fetchHistory();
      fetchProgress();
    }
  }, [user]);

  const toggleMilestone = async (milestone) => {
    try {
      const isCompleted = progressData.completedMilestones.includes(milestone);
      const updatedMilestones = isCompleted 
        ? progressData.completedMilestones.filter(m => m !== milestone)
        : [...progressData.completedMilestones, milestone];
      
      const newProgress = Math.min(100, Math.round((updatedMilestones.length / 5) * 100));

      const { data } = await axios.put('http://localhost:5000/progress/update', 
        { completedMilestones: updatedMilestones, overallLearningProgress: newProgress, skillCompletionPercentage: newProgress },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      setProgressData(data);
    } catch(err) {
      console.error('Error updating milestone', err);
    }
  };

  const handleUpdateCustomTasks = async (newCustomTasks) => {
    try {
      const { data } = await axios.put('http://localhost:5000/progress/update', 
        { customTasks: newCustomTasks },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      // Fallback: If backend is outdated/not restarted and strips customTasks, retain front-end state optimistically
      const mergedData = { ...data, customTasks: data.customTasks || newCustomTasks };
      setProgressData(mergedData);
    } catch(err) {
      console.error('Error adding custom task', err);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }} className="rounded-full h-12 w-12 border-4 border-primary/20 border-t-primary"></motion.div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <div className="bg-red-50 dark:bg-red-900/30 text-red-500 p-6 rounded-2xl border border-red-200 dark:border-red-800 text-center font-bold">
          <AlertTriangle className="w-10 h-10 mx-auto mb-4" />
          <h2 className="text-xl mb-2">Session Invalidated!</h2>
          <p className="text-sm font-medium text-red-700 dark:text-red-400 max-w-sm">
            {error}. The In-Memory database has restarted. Please navigate to the top right and <span className="underline">Sign Out</span>, then register a fresh account.
          </p>
        </div>
      </div>
    );
  }

  if (history.length === 0) {
    return (
      <motion.div initial={{y:20, opacity:0}} animate={{y:0, opacity:1}} className="text-center py-24 px-4 card mt-8 shadow-xl shadow-primary/5 border-0 bg-white/60 dark:bg-gray-800/60 glass max-w-3xl mx-auto">
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-orange-50 dark:bg-gray-700 mb-6 border-8 border-white dark:border-gray-800 shadow-sm">
          <FileText className="h-10 w-10 text-primary" />
        </div>
        <h2 className="text-4xl font-black text-gray-800 dark:text-gray-100 mb-4 tracking-tight">No Insights Yet</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-10 max-w-sm mx-auto text-lg font-medium">
          Input your explicit skills manually or upload your resume to generate a dynamic personalized career roadmap.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link to="/skills/input" className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-gray-800 to-gray-700 dark:from-gray-700 dark:to-gray-600 text-white font-bold px-8 py-4 rounded-xl transition-all shadow-lg hover:shadow-gray-400/30 transform hover:-translate-y-1">
            <Code2 className="h-5 w-5" /> Manual Entry
          </Link>
          <Link to="/upload" className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-primary-light text-white font-bold px-8 py-4 rounded-xl transition-all shadow-lg hover:shadow-primary/30 transform hover:-translate-y-1">
            <PlusCircle className="h-5 w-5" /> Upload Resume
          </Link>
        </div>
      </motion.div>
    );
  }

  const latestAnalysis = history[0];

  // Mock Categorization Logic (Since DB contains plain strings)
  const getDifficulty = (skill) => {
    if (skill.length > 8 || ['kubernetes', 'aws', 'docker'].includes(skill.toLowerCase())) return 'Advanced';
    if (['react', 'node', 'express'].includes(skill.toLowerCase())) return 'Intermediate';
    return 'Beginner';
  };
  const getCategory = (skill) => {
    const s = skill.toLowerCase();
    if (['react', 'html', 'css'].includes(s)) return 'Frontend';
    if (['node', 'python', 'java'].includes(s)) return 'Backend';
    if (['sql', 'mongo', 'postgres'].includes(s)) return 'Database';
    if (['docker', 'aws', 'kubernetes'].includes(s)) return 'DevOps';
    return 'General';
  };

  const DOMAINS = ['All', ...new Set(latestAnalysis.distribution?.map(d => d.domain) || [])];
  const DIFFICULTIES = ['All', 'Beginner', 'Intermediate', 'Advanced'];
  const CATEGORIES = ['All', 'Frontend', 'Backend', 'Database', 'DevOps', 'General'];

  // FILTER LOGIC
  const searchMatch = (text) => text.toLowerCase().includes((searchTerm || '').toLowerCase());
  
  const filteredStrengths = (latestAnalysis.strengths || []).filter(s => 
    searchMatch(s) && 
    (difficultyFilter === 'All' || getDifficulty(s) === difficultyFilter) &&
    (categoryFilter === 'All' || getCategory(s) === categoryFilter)
  );

  const filteredWeaknesses = (latestAnalysis.weaknesses || []).filter(w => 
    searchMatch(w) && 
    (difficultyFilter === 'All' || getDifficulty(w) === difficultyFilter) &&
    (categoryFilter === 'All' || getCategory(w) === categoryFilter)
  );

  const filteredRoles = (latestAnalysis.recommendations || []).filter(r => 
    searchMatch(r.role) || r.learningRoadmap?.some(item => searchMatch(item))
  );

  const filteredRadarData = (latestAnalysis.distribution || []).filter(d => domainFilter === 'All' || d.domain === domainFilter);

  const pieData = [
    { name: 'Strengths', value: filteredStrengths.length },
    { name: 'Moderate', value: latestAnalysis.moderate.length },
    { name: 'Weaknesses', value: filteredWeaknesses.length }
  ];
  
  const hasPieData = pieData.some(d => d.value > 0);
  const hasRadarData = filteredRadarData.some(d => d.score > 0);

  return (
    <div className="flex flex-col lg:flex-row gap-8 pb-16">
      
      {/* Persistant Left Sidebar */}
      <aside className="w-full lg:w-72 flex-shrink-0">
        <div className="sticky top-24 card p-6 shadow-xl shadow-gray-200/40 dark:shadow-none bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-3xl space-y-2 relative z-20">
          <h3 className="text-xs font-black uppercase text-gray-500 tracking-widest pl-3 mb-4">Command Center</h3>
          
          <button 
            onClick={() => setActiveTab('overview')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${
              activeTab === 'overview' 
                ? 'bg-primary text-white shadow-md shadow-primary/20' 
                : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50'
            }`}
          >
            <LayoutDashboard className="w-5 h-5" /> Dashboard Overview
          </button>

          <button 
            onClick={() => setActiveTab('graphs')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${
              activeTab === 'graphs' 
                ? 'bg-blue-500 text-white shadow-md shadow-blue-500/20' 
                : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50'
            }`}
          >
            <BarChart2 className="w-5 h-5" /> Graph Analytics
          </button>

          <button 
            onClick={() => setActiveTab('mentors')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${
              activeTab === 'mentors' 
                ? 'bg-indigo-500 text-white shadow-md shadow-indigo-500/20' 
                : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50'
            }`}
          >
            <Users className="w-5 h-5" /> AI Mentor Matches
          </button>

          <div className="my-6 border-t border-gray-100 dark:border-gray-700"></div>

          <Link 
            to="/upload"
            className="w-full flex items-center gap-3 px-4 py-4 rounded-xl font-black text-white bg-gradient-to-r from-gray-800 to-gray-900 dark:from-gray-700 dark:to-gray-600 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-gray-400/20"
          >
            <UploadCloud className="w-5 h-5 text-green-400" /> Upload Resume
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 space-y-10 min-w-0">
      


      <AnimatePresence mode="wait">
        <motion.div
           key={activeTab}
           initial={{ opacity: 0, x: -20 }}
           animate={{ opacity: 1, x: 0 }}
           exit={{ opacity: 0, x: 20 }}
           transition={{ duration: 0.2 }}
           className="w-full"
        >
          {activeTab === 'overview' && (
        <div className="space-y-10">
      {/* User Progress Profile */}
      <motion.div initial={{y:20, opacity:0}} animate={{y:0, opacity:1}} className="card border-0 shadow-xl shadow-gray-200/40 dark:shadow-none p-8 bg-gradient-to-r from-blue-50 to-indigo-50/30 dark:from-gray-800 dark:to-gray-900 border border-blue-100/50 dark:border-blue-900/30 rounded-3xl">
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="flex-shrink-0 w-24 h-24 rounded-full bg-gradient-to-br from-primary to-primary-light flex items-center justify-center shadow-lg shadow-primary/30">
            <User className="h-10 w-10 text-white" />
          </div>
          <div className="flex-1 w-full space-y-6">
            <div className="flex flex-col sm:flex-row justify-between sm:items-end mb-4">
              <div>
                <h2 className="text-3xl font-black text-gray-900 dark:text-white capitalize">{user.name}'s Profile</h2>
                <p className="text-gray-500 dark:text-gray-400 font-medium">Tracking your AI Analysis Milestones</p>
              </div>
              <div className="text-right mt-2 sm:mt-0">
                <span className="text-sm font-bold text-gray-500 dark:text-gray-400">Analysis Source:</span>
                <p className="font-bold text-gray-800 dark:text-gray-200">{latestAnalysis.filename || 'Manual Input'}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm font-bold mb-2">
                  <span className="text-gray-700 dark:text-gray-300 flex items-center gap-2"><Zap className="h-4 w-4 text-yellow-500"/> Overall Learning Progress</span>
                  <span className="text-primary">{progressData.overallLearningProgress}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                  <motion.div initial={{width:0}} animate={{width:`${progressData.overallLearningProgress}%`}} transition={{duration:1, ease:"easeOut"}} className="bg-primary h-full rounded-full"></motion.div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm font-bold mb-2">
                  <span className="text-gray-700 dark:text-gray-300 flex items-center gap-2"><Target className="h-4 w-4 text-green-500"/> Skill Completion Percentage</span>
                  <span className="text-green-500">{progressData.skillCompletionPercentage}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                  <motion.div initial={{width:0}} animate={{width:`${progressData.skillCompletionPercentage}%`}} transition={{duration:1, delay:0.2, ease:"easeOut"}} className="bg-gradient-to-r from-green-400 to-green-500 h-full rounded-full"></motion.div>
                </div>
              </div>
            </div>
            
            {/* Gamification Badge Trophy Case */}
            <div className="pt-4 border-t border-gray-200/40 dark:border-gray-700/50">
              <h4 className="text-xs font-black uppercase text-gray-500 mb-3 tracking-widest">Unlocked Achievements</h4>
              <div className="flex flex-wrap gap-4 min-h-[4rem]">
                <AnimatePresence>
                  {progressData.skillCompletionPercentage >= 20 && (
                    <motion.div initial={{ scale: 0, rotate: -45 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }} className="flex flex-col items-center">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-bronze-400 to-yellow-600 shadow-md shadow-yellow-600/20 flex items-center justify-center border-2 border-white/20 relative group">
                        <Award className="w-6 h-6 text-white"/>
                      </div>
                      <span className="text-[10px] font-bold mt-1 text-gray-600 dark:text-gray-400">Novice</span>
                    </motion.div>
                  )}
                  {progressData.skillCompletionPercentage >= 50 && (
                    <motion.div initial={{ scale: 0, rotate: -45 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }} className="flex flex-col items-center">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-300 to-gray-500 shadow-md shadow-gray-500/20 flex items-center justify-center border-2 border-white/20">
                        <Award className="w-6 h-6 text-white"/>
                      </div>
                      <span className="text-[10px] font-bold mt-1 text-gray-600 dark:text-gray-400">Specialist</span>
                    </motion.div>
                  )}
                  {progressData.skillCompletionPercentage >= 80 && (
                    <motion.div initial={{ scale: 0, rotate: -45 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }} className="flex flex-col items-center">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-300 to-amber-500 shadow-md shadow-amber-500/40 flex items-center justify-center border-2 border-white/20">
                        <Award className="w-6 h-6 text-white"/>
                      </div>
                      <span className="text-[10px] font-bold mt-1 text-gray-600 dark:text-gray-400">Architect</span>
                    </motion.div>
                  )}
                  {progressData.skillCompletionPercentage >= 100 && (
                    <motion.div initial={{ scale: 0, rotate: -45 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }} className="flex flex-col items-center">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-purple-600/50 flex items-center justify-center border-2 border-white/50 animate-pulse">
                        <Zap className="w-6 h-6 text-white"/>
                      </div>
                      <span className="text-[10px] font-bold mt-1 text-purple-600 dark:text-purple-400">AI Master</span>
                    </motion.div>
                  )}
                  {progressData.skillCompletionPercentage < 20 && (
                    <div className="text-sm italic font-medium text-gray-400 dark:text-gray-500 flex items-center h-12">Complete tasks to earn badges!</div>
                  )}
                </AnimatePresence>
              </div>
            </div>
            
          </div>
        </div>
      </motion.div>

      {/* Advanced AI Features */}
      <motion.div initial={{y:20, opacity:0}} animate={{y:0, opacity:1}} transition={{delay: 0.1}}>
        <CareerSimulator recommendations={filteredRoles} currentSkills={latestAnalysis.strengths} />
      </motion.div>

      <motion.div initial={{y:20, opacity:0}} animate={{y:0, opacity:1}} transition={{delay: 0.2}} className="w-full">
        <LearningPlanner 
          recommendations={filteredRoles} 
          completedMilestones={progressData.completedMilestones}
          customTasks={progressData.customTasks || []}
          onToggleMilestone={toggleMilestone}
          onUpdateCustomTasks={handleUpdateCustomTasks}
        />
      </motion.div>

          {/* Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div initial={{scale:0.95, opacity:0}} animate={{scale:1, opacity:1}} transition={{delay:0.1}} className="card border-0 shadow-lg shadow-gray-200/40 dark:shadow-none p-6 flex flex-col h-full bg-gradient-to-br from-green-50 to-emerald-50/20 dark:from-gray-800 dark:to-gray-800 border border-green-100/50 dark:border-green-900/30">
              <h3 className="font-bold text-gray-800 dark:text-green-400 text-lg flex items-center gap-2 mb-4">
                <Award className="h-5 w-5 text-green-500" /> Core Superpowers
              </h3>
              <div className="flex flex-wrap gap-2 flex-grow content-start">
                {filteredStrengths.slice(0, 15).map((s, i) => (
                  <span key={i} className="px-3 py-1 bg-white dark:bg-gray-700 text-green-700 dark:text-green-300 rounded-lg text-sm font-bold capitalize border border-green-200 dark:border-green-700 shadow-sm cursor-default hover:border-green-400 transition-colors">{s}</span>
                ))}
                {filteredStrengths.length === 0 && <span className="text-gray-400 text-sm font-medium italic">No strengths matching filters.</span>}
              </div>
            </motion.div>

            <motion.div initial={{scale:0.95, opacity:0}} animate={{scale:1, opacity:1}} transition={{delay:0.3}} className="card border-0 shadow-lg shadow-gray-200/40 dark:shadow-none p-6 flex flex-col h-full bg-gradient-to-br from-red-50 to-rose-50/20 dark:from-gray-800 dark:to-gray-800 border border-red-100/50 dark:border-red-900/30">
              <h3 className="font-bold text-gray-800 dark:text-red-400 text-lg flex items-center gap-2 mb-4">
                <AlertTriangle className="h-5 w-5 text-red-500" /> Key Weaknesses
              </h3>
              <div className="flex flex-wrap gap-2 flex-grow content-start">
                {filteredWeaknesses.slice(0, 15).map((w, i) => (
                  <span key={i} className="px-3 py-1 bg-white dark:bg-gray-700 text-red-700 dark:text-red-300 rounded-lg text-sm font-bold capitalize border border-red-200 dark:border-red-700 shadow-sm cursor-default hover:border-red-400 transition-colors">{w}</span>
                ))}
                {filteredWeaknesses.length === 0 && <span className="text-gray-400 text-sm font-medium italic">No weaknesses matching filters.</span>}
              </div>
            </motion.div>
          </div>

          {/* Pathways & Learning */}
          <motion.div initial={{y:20, opacity:0}} animate={{y:0, opacity:1}} transition={{delay:0.5}} className="space-y-6">
            <div className="bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-3xl p-8 text-gray-800 dark:text-white shadow-xl shadow-gray-200/50 dark:shadow-gray-900/40 border border-gray-100 dark:border-gray-700">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-primary/10 dark:bg-white/20 p-2.5 rounded-xl"><Target className="h-6 w-6 text-primary dark:text-white" /></div>
                <h2 className="text-2xl font-black text-gray-900 dark:text-white">AI Career Pathways</h2>
              </div>
              
              <div className="space-y-6">
                {filteredRoles.map((rec, index) => (
                  <div key={index} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 shadow-sm dark:shadow-md hover:shadow-md dark:hover:bg-gray-700/80 transition-all">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-5">
                      <div>
                        <h4 className="font-bold text-2xl tracking-tight text-gray-900 dark:text-white">{rec.role}</h4>
                        <div className="flex items-center gap-3 mt-2">
                          <div className="w-32 bg-gray-200 dark:bg-gray-600 rounded-full h-2.5 overflow-hidden">
                            <div className={`h-full rounded-full ${index === 0 ? 'bg-primary' : 'bg-gray-400 dark:bg-gray-400'}`} style={{ width: `${rec.matchPercentage}%` }}></div>
                          </div>
                          <span className="text-sm font-bold opacity-80 text-gray-600 dark:text-gray-300">{rec.matchPercentage}% Match</span>
                        </div>
                      </div>
                    </div>

                    {rec.learningRoadmap && rec.learningRoadmap.length > 0 && (
                      <div className="mt-5 bg-gray-50 dark:bg-gray-900/50 rounded-xl p-5 border border-gray-100 dark:border-gray-700">
                        <h5 className="text-xs font-bold text-primary uppercase tracking-wider mb-4 flex items-center gap-2 text-primary">
                          <BookOpen className="h-4 w-4" /> Recommended Learning Roadmap
                        </h5>
                        <div className="space-y-3">
                          {rec.learningRoadmap.map((item, i) => {
                            const isCompleted = progressData.completedMilestones.includes(item);
                            return (
                              <button 
                                key={i} 
                                onClick={() => toggleMilestone(item)}
                                className={`w-full flex items-start gap-3 p-3 rounded-xl transition-all text-left ${isCompleted ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800/50' : 'hover:bg-white dark:hover:bg-gray-800 border border-transparent'}`}
                              >
                                <span className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-black shadow-inner transition-colors ${isCompleted ? 'bg-green-500 text-white' : 'bg-primary/10 dark:bg-primary/20 text-primary'}`}>
                                  {isCompleted ? <CheckCircle2 className="h-4 w-4"/> : i+1}
                                </span>
                                <span className={`text-sm font-medium pt-0.5 transition-colors ${isCompleted ? 'text-green-700 dark:text-green-400 line-through opacity-70' : 'text-gray-700 dark:text-gray-300'}`}>{item}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                {filteredRoles.length === 0 && <div className="text-gray-500 p-4 font-medium text-center">No roles match your search.</div>}
              </div>
            </div>
          </motion.div>
        </div>
          )}

          {activeTab === 'mentors' && (
             <div className="w-full">
               <div className="flex justify-between items-center mb-8 pb-4 border-b border-gray-200 dark:border-gray-800">
                 <h2 className="text-3xl font-black text-gray-900 dark:text-white flex items-center gap-3">
                   <Users className="text-indigo-500 w-8 h-8"/> AI Mentor Matches
                 </h2>
                 <button onClick={() => setActiveTab('overview')} className="px-4 py-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 font-bold rounded-xl transition-colors shadow-sm flex items-center gap-2">
                   <X className="w-5 h-5"/> Close Mentors
                 </button>
               </div>
               <MentorRecommendations recommendations={filteredRoles} />
             </div>
          )}

          {activeTab === 'graphs' && (
        <div className="w-full">
          <div className="flex justify-between items-center mb-8 pb-4 border-b border-gray-200 dark:border-gray-800">
            <h2 className="text-3xl font-black text-gray-900 dark:text-white flex items-center gap-3">
              <BarChart2 className="text-blue-500 w-8 h-8"/> Complete Graph Analytics
            </h2>
            <button onClick={() => setActiveTab('overview')} className="px-4 py-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 font-bold rounded-xl transition-colors shadow-sm flex items-center gap-2">
              <X className="w-5 h-5"/> Close Graphs
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Radar Graph */}
            <div className="card shadow-xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 flex flex-col items-center p-8 rounded-3xl">
              <div className="mb-6 w-full text-center">
                <h3 className="font-bold text-gray-900 dark:text-white text-2xl mb-2">Domain Footprint</h3>
                <p className="text-gray-500 dark:text-gray-400">Your mapped proficiency across major tech sectors.</p>
              </div>
              <div className="h-[400px] w-full flex items-center justify-center">
                {hasRadarData ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="75%" data={filteredRadarData}>
                      <PolarGrid stroke="#9CA3AF" />
                      <PolarAngleAxis dataKey="domain" tick={{ fill: '#6b7280', fontSize: 13, fontWeight: 700 }} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                      <Radar name="Proficiency" dataKey="score" stroke="#3B82F6" strokeWidth={3} fill="#3B82F6" fillOpacity={0.5} />
                      <Tooltip contentStyle={{backgroundColor: '#1F2937', color: '#F9FAFB', borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.2)'}} />
                    </RadarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="text-gray-400 text-lg font-medium italic">No radar data matches to display.</div>
                )}
              </div>
            </div>

            {/* Pie Chart */}
            <div className="card shadow-xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 p-8 rounded-3xl flex flex-col items-center">
              <div className="mb-6 w-full text-center">
                <h3 className="font-bold text-gray-900 dark:text-white text-2xl mb-2">Skill Balance Overlay</h3>
                <p className="text-gray-500 dark:text-gray-400">Visual mapping of capabilities to identify weak points.</p>
              </div>
              <div className="h-[350px] w-full flex items-center justify-center">
                {hasPieData ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={pieData} cx="50%" cy="50%" innerRadius={90} outerRadius={120} paddingAngle={8} dataKey="value" stroke="none">
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{backgroundColor: '#1F2937', color: '#F9FAFB', borderRadius:'12px', border:'none'}} />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="text-gray-400 text-lg font-medium italic">No sufficient skill footprint for distribution graph.</div>
                )}
              </div>
              <div className="flex justify-center gap-6 mt-8">
                <div className="flex items-center gap-2 text-sm font-black text-gray-700 dark:text-gray-300"><div className="w-4 h-4 rounded-full bg-[#FF7B54]"></div> Strengths</div>
                <div className="flex items-center gap-2 text-sm font-black text-gray-700 dark:text-gray-300"><div className="w-4 h-4 rounded-full bg-[#10B981]"></div> Moderate</div>
                <div className="flex items-center gap-2 text-sm font-black text-gray-700 dark:text-gray-300"><div className="w-4 h-4 rounded-full bg-[#F43F5E]"></div> Weaknesses</div>
              </div>
            </div>
          </div>
        </div>
          )}
        </motion.div>
      </AnimatePresence>

      </div>
    </div>
  );
};

export default Dashboard;
