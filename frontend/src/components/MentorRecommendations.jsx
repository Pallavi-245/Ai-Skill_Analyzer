import React from 'react';
import { Users, ExternalLink, GraduationCap, Code } from 'lucide-react';
import { motion } from 'framer-motion';

const MENTOR_DB = [
  { name: 'Sarah Drasner', domain: 'Frontend', expertise: ['vue', 'react', 'css'], link: 'https://www.youtube.com/@TraversyMedia', role: 'Frontend Channel' },
  { name: 'Dan Abramov', domain: 'Frontend', expertise: ['react', 'javascript'], link: 'https://www.geeksforgeeks.org/react-tutorial/', role: 'GfG React Docs' },
  { name: 'Hussein Nasser', domain: 'Backend', expertise: ['node', 'sql', 'backend engineering'], link: 'https://www.youtube.com/c/HusseinNasser-software-engineering', role: 'Backend Specialist' },
  { name: 'Andrew Ng', domain: 'Data Science', expertise: ['machine learning', 'python', 'deep learning'], link: 'https://www.tutorialspoint.com/machine_learning/index.htm', role: 'TutorialsPoint AI' },
  { name: 'Kelsey Hightower', domain: 'DevOps', expertise: ['kubernetes', 'docker', 'gcp'], link: 'https://www.geeksforgeeks.org/docker-tutorial/', role: 'GfG Docker Core' }
];

const MentorRecommendations = ({ recommendations }) => {
  const topRole = recommendations?.[0];
  const missingSkills = topRole?.missingSkills || [];

  // Generate recommendations by cross-referencing user missing skills with mentor expertise
  const recommendedMentors = MENTOR_DB.filter(mentor => 
    mentor.expertise.some(skill => missingSkills.includes(skill)) ||
    mentor.domain.toLowerCase().includes(topRole?.role.toLowerCase().split(' ')[0] || 'never')
  ).slice(0, 2);

  // If no strict matches, provide generally good mentors spanning tech
  const displayMentors = recommendedMentors.length > 0 ? recommendedMentors : MENTOR_DB.slice(0, 2);

  return (
    <div className="card shadow-lg bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-gray-800 dark:to-gray-900 border border-indigo-100 dark:border-gray-700 rounded-3xl p-6">
      <div className="flex items-center gap-2 mb-6">
        <div className="bg-indigo-500/10 p-2 rounded-lg text-indigo-600 dark:text-indigo-400"><Users className="w-5 h-5"/></div>
        <h3 className="font-bold text-xl text-gray-900 dark:text-white">AI Mentor Matches</h3>
      </div>
      
      <div className="space-y-4">
        {displayMentors.map((mentor, idx) => (
          <motion.a
            href={mentor.link}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            key={idx} 
            className="block p-4 rounded-xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity">
               <ExternalLink className="w-4 h-4 text-indigo-500" />
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-black text-lg">
                {mentor.name.charAt(0)}
              </div>
              <div>
                <h4 className="font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">{mentor.name}</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">{mentor.role}</p>
                <div className="flex gap-2 flex-wrap mt-2">
                  {mentor.expertise.slice(0, 2).map((exp, i) => (
                    <span key={i} className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300">
                      {exp}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </div>
  );
};

export default MentorRecommendations;
