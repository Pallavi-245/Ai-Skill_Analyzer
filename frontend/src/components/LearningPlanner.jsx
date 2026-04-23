import React, { useState } from 'react';
import { Calendar, CheckSquare, Square, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const LearningPlanner = ({ recommendations, completedMilestones, customTasks, onToggleMilestone, onUpdateCustomTasks }) => {
  const [newTask, setNewTask] = useState('');
  
  const topRole = recommendations?.[0];
  const roadmap = topRole?.learningRoadmap || [];
  
  // Combine AI roadmap with user custom tasks
  const allTasks = [...roadmap, ...customTasks];
  
  // Filter OUT any tasks that have already been marked completed
  const pendingTasks = allTasks.filter(task => !completedMilestones?.includes(task));

  const getWeekDays = () => ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const handleAddTask = (e) => {
    e.preventDefault();
    const taskName = newTask.trim();
    // Guard against empty strings or exact duplicate tasks breaking React keys
    if (!taskName || allTasks.includes(taskName)) return;
    onUpdateCustomTasks([...customTasks, taskName]);
    setNewTask('');
  };

  return (
    <div className="card shadow-xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-3xl p-6 flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className="bg-primary/10 p-2 rounded-xl text-primary"><Calendar className="w-5 h-5"/></div>
          <h3 className="font-black text-xl text-gray-900 dark:text-white tracking-tight">AI Weekly Planner</h3>
        </div>
        <span className="text-xs font-bold text-gray-500 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full uppercase tracking-widest">{pendingTasks.length} Pending</span>
      </div>
      
      <div className="flex-1 overflow-hidden flex flex-col">
        {pendingTasks.length === 0 ? (
          <motion.div initial={{opacity:0, scale:0.9}} animate={{opacity:1, scale:1}} className="flex flex-col items-center justify-center flex-1 py-10">
            <div className="w-16 h-16 bg-green-50 dark:bg-green-900/30 text-green-500 rounded-full flex items-center justify-center mb-4">
              <CheckSquare className="w-8 h-8" />
            </div>
            <p className="text-gray-900 dark:text-white font-bold text-lg mb-1">Inbox Zero</p>
            <p className="text-gray-500 dark:text-gray-400 text-sm font-medium text-center">You have completed all pending roadmap tasks!</p>
          </motion.div>
        ) : (
          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-3 pb-4">
            <AnimatePresence>
              {pendingTasks.map((task, idx) => {
                const assignedDay = getWeekDays()[idx % 7];
                return (
                  <motion.div 
                    key={task} // Stable key is critical for AnimatePresence
                    initial={{ opacity: 0, x: -20, height: 0 }}
                    animate={{ opacity: 1, x: 0, height: 'auto' }}
                    exit={{ opacity: 0, x: 20, scale: 0.95, height: 0, padding: 0, margin: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div 
                      onClick={() => onToggleMilestone && onToggleMilestone(task)}
                      className="flex items-center justify-between p-4 rounded-2xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 cursor-pointer shadow-sm hover:shadow-md hover:border-primary/50 transition-all group"
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-500 dark:text-gray-400 font-bold text-xs group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                          {assignedDay}
                        </div>
                        <span className="text-sm font-bold text-gray-700 dark:text-gray-200">
                          {task.replace('Complete: ', '').replace('Build a project heavily depending on ', 'Project: ')}
                        </span>
                      </div>
                      <Square className="w-5 h-5 text-gray-300 dark:text-gray-600 group-hover:text-primary transition-colors shrink-0 ml-4" />
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>
        )}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
        <form onSubmit={handleAddTask} className="flex gap-2">
          <input 
            type="text" 
            value={newTask} 
            onChange={(e) => setNewTask(e.target.value)} 
            placeholder="Add custom course or task..."
            className="flex-1 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-sm rounded-xl px-4 py-3 text-gray-800 dark:text-gray-200 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-medium"
          />
          <motion.button 
            whileHover={{ scale: 1.05 }} 
            whileTap={{ scale: 0.95 }}
            type="submit" 
            disabled={!newTask.trim()}
            className="bg-gray-900 dark:bg-primary text-white p-3 rounded-xl hover:bg-primary dark:hover:bg-primary-light transition-colors shadow-sm disabled:opacity-50 flex-shrink-0"
          >
            <Plus className="w-5 h-5" />
          </motion.button>
        </form>
      </div>

    </div>
  );
};

export default LearningPlanner;
