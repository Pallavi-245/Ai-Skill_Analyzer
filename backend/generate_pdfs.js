const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

const outputDir = path.join(__dirname, '..', 'Sample_Resumes');

if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir);
}

function createResume(filename, name, role, experience, skills) {
  const doc = new PDFDocument({ margin: 50 });
  const filepath = path.join(outputDir, filename);
  doc.pipe(fs.createWriteStream(filepath));
  
  doc.fontSize(24).font('Helvetica-Bold').text(name, { align: 'center' });
  doc.moveDown(0.5);
  doc.fontSize(16).fillColor('gray').text(role, { align: 'center' });
  
  doc.moveDown(2);
  doc.fontSize(14).fillColor('black').font('Helvetica-Bold').text('Professional Summary');
  doc.moveDown(0.5);
  doc.fontSize(12).font('Helvetica').text(`Highly motivated software professional with extensive experience in architecting solutions. Passionate about exploring new tech stacks and solving complex engineering problems.`);
  
  doc.moveDown(1.5);
  doc.fontSize(14).font('Helvetica-Bold').text('Experience');
  doc.moveDown(0.5);
  doc.fontSize(12).font('Helvetica').text(experience);
  
  doc.moveDown(1.5);
  doc.fontSize(14).font('Helvetica-Bold').text('Technical Skills');
  doc.moveDown(0.5);
  doc.fontSize(12).font('Helvetica').text(skills.join(', '));
  
  doc.end();
  console.log(`Created: ${filepath}`);
}

createResume(
    '1_Frontend_React_Developer.pdf', 
    'Alex Morgan', 
    'Senior Frontend Engineer',
    '• 5 years building scalable SPAs.\n• Maintained extensive component libraries.\n• Optimized web vitals for heavy dashboards.',
    ['Javascript', 'React', 'CSS', 'HTML', 'TypeScript', 'Tailwind', 'Next.js']
);

createResume(
    '2_Data_Science_Analyst.pdf', 
    'Sam Rivera', 
    'Data Scientist',
    '• 3 years mapping datasets.\n• Built predictive ML models using scikit-learn.\n• Created Tableau visualizations for executives.',
    ['Python', 'Machine Learning', 'SQL', 'Pandas', 'TensorFlow', 'Statistics', 'Tableau']
);

createResume(
    '3_DevOps_Cloud_Engineer.pdf', 
    'Jordan Taylor', 
    'DevOps / SRE',
    '• Built zero-downtime deployment pipelines.\n• Managed clusters serving millions of requests.\n• Configured auto-scaling groups on AWS.',
    ['Docker', 'AWS', 'Linux', 'Kubernetes', 'bash', 'CI/CD']
);

createResume(
    '4_FullStack_Generalist.pdf', 
    'Casey Park', 
    'Full Stack Web Developer',
    '• Handled both frontend components and RESTful APIs.\n• Built entire e-commerce MVP from scratch.',
    ['Javascript', 'React', 'Node', 'Express', 'MongoDB', 'SQL', 'HTML']
);
