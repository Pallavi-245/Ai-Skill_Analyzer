// Advanced AI Engine for Resume & Skill Parsing

const SKILLS_DB = {
  Frontend: ['react', 'vue', 'angular', 'html', 'css', 'javascript', 'typescript', 'tailwind', 'bootstrap', 'next.js', 'redux', 'svelte', 'framer motion'],
  Backend: ['node', 'express', 'python', 'django', 'flask', 'java', 'spring', 'ruby', 'rails', 'php', 'mongodb', 'sql', 'postgresql', 'mysql', 'api', 'graphql'],
  Data_Science: ['python', 'r', 'pandas', 'numpy', 'machine learning', 'deep learning', 'tensorflow', 'keras', 'pytorch', 'statistics', 'sql', 'tableau'],
  Data_Analyst: ['sql', 'excel', 'tableau', 'power bi', 'python', 'r', 'statistics', 'data visualization'],
  DevOps: ['docker', 'kubernetes', 'aws', 'azure', 'gcp', 'ci/cd', 'linux', 'bash', 'jenkins', 'terraform'],
};

const CAREER_PROFILES = [
  { role: 'Frontend Developer', category: 'Frontend', coreSkills: ['javascript', 'react', 'css', 'html', 'typescript', 'next.js', 'tailwind'] },
  { role: 'Backend Developer', category: 'Backend', coreSkills: ['node', 'python', 'sql', 'api', 'mongodb', 'express', 'postgresql'] },
  { role: 'Data Scientist', category: 'Data_Science', coreSkills: ['python', 'machine learning', 'sql', 'statistics', 'pandas', 'tensorflow'] },
  { role: 'Data Analyst', category: 'Data_Analyst', coreSkills: ['sql', 'excel', 'tableau', 'data visualization', 'power bi'] },
  { role: 'Full Stack Developer', category: 'FullStack', coreSkills: ['javascript', 'react', 'node', 'sql', 'api', 'mongodb', 'html', 'css'] },
  { role: 'DevOps Engineer', category: 'DevOps', coreSkills: ['docker', 'aws', 'ci/cd', 'linux', 'kubernetes', 'bash'] },
];

const LEARNING_PATHS = {
  'javascript': ['FreeCodeCamp JS Algorithms', 'JS: Understanding the Weird Parts (Udemy)'],
  'react': ['React Docs Tutorial', 'React - The Complete Guide (Udemy)'],
  'node': ['Node.js API Masterclass', 'Build a backend with Express & MongoDB'],
  'python': ['100 Days of Code: Complete Python Bootcamp', 'Python for Data Science (Coursera)'],
  'sql': ['SQL for Data Science (Coursera)', 'PostgreSQL Tutorial on Mode'],
  'machine learning': ['Andrew Ng Machine Learning (Stanford)', 'Hands-On Tech with Scikit-Learn'],
  'docker': ['Docker Mastery (Udemy)', 'Official Docker Docs'],
  'aws': ['AWS Certified Solutions Architect Course', 'AWS Cloud Practitioner Essentials']
};

exports.extractData = (text = "", manualSkills = []) => {
  const lowerText = text.toLowerCase();
  let extractedSkills = new Set();
  
  // Rule-based Extraction from Text
  Object.values(SKILLS_DB).flat().forEach(skill => {
    const regex = new RegExp(`\\b${skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    if (regex.test(lowerText)) {
      extractedSkills.add(skill);
    }
  });

  const skillsFromText = Array.from(extractedSkills);
  const manualSkillsArr = manualSkills.map(m => m.skill.toLowerCase());
  
  // Combine all skills
  const allKnownSkills = Array.from(new Set([...skillsFromText, ...manualSkillsArr]));

  // Profile Competency Analysis
  let strengths = [];
  let moderate = [];
  let weaknesses = [];

  // If manual percentages are provided, use them for basic classification
  manualSkills.forEach(ms => {
    if (ms.proficiency >= 80) strengths.push(ms.skill.toLowerCase());
    else if (ms.proficiency >= 40) moderate.push(ms.skill.toLowerCase());
    else weaknesses.push(ms.skill.toLowerCase());
  });

  // Supplement strengths with text-matched skills (assuming they are moderate/strong if listed on resume)
  skillsFromText.forEach(s => {
    if (!strengths.includes(s) && !moderate.includes(s) && !weaknesses.includes(s)) {
      strengths.push(s); // Assume strong if explicitly mapped by text extraction
    }
  });

  // Calculate radar graph distributions
  const distribution = Object.keys(SKILLS_DB).map(domain => {
    const domainSkills = SKILLS_DB[domain];
    const matchCount = allKnownSkills.filter(s => domainSkills.includes(s)).length;
    // Base 100% off 5 matched core skills per domain for a realistic profile
    const score = Math.min(Math.round((matchCount / 5) * 100), 100);
    return { domain: domain.replace('_', ' '), score };
  });

  // Career Matching Logic
  const recommendations = CAREER_PROFILES.map(profile => {
    const profileSkills = profile.coreSkills; 
    const matchCount = allKnownSkills.filter(s => profileSkills.includes(s)).length;
    
    let percentage = (matchCount / profileSkills.length) * 100;
    if (percentage > 100) percentage = 100;
    
    const missingSkills = profileSkills.filter(s => !allKnownSkills.includes(s));
    
    // Generate actionable roadmap
    const learningRoadmap = missingSkills.map(skill => {
        return LEARNING_PATHS[skill] 
          ? `Complete: ${LEARNING_PATHS[skill][0]}` 
          : `Build a project heavily depending on ${skill}`;
    });

    return {
      role: profile.role,
      matchPercentage: Math.round(percentage),
      missingSkills,
      learningRoadmap
    };
  }).sort((a, b) => b.matchPercentage - a.matchPercentage);

  const topRoles = recommendations.slice(0, 3);
  
  // If we have very few weaknesses globally, pull some from the best role
  if (weaknesses.length === 0 && topRoles.length > 0) {
     weaknesses = topRoles[0].missingSkills.slice(0, 3);
  }

  return {
    extractedSkills: skillsFromText,
    manualSkills,
    strengths,
    moderate,
    weaknesses,
    recommendations: topRoles,
    distribution
  };
};
