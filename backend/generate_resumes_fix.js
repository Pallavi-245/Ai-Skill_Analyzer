const fs = require('fs');
const PDFDocument = require('pdfkit');
const path = require('path');

const resumes = [
  {
    name: '1_Frontend_React_Developer.pdf',
    content: "EXPERIENCE\nFrontend Developer | WebCorp\n- Built scalable UI using React, Next.js, and TypeScript.\n- Styled interfaces using Tailwind CSS and Framer Motion.\n- Maintained component library using HTML, CSS, JavaScript.\n- Reduced load times by 40%.\n\nEDUCATION\nB.S. Computer Science",
  },
  {
    name: '2_Data_Science_Analyst.pdf',
    content: "EXPERIENCE\nData Scientist | AI Innovations\n- Built neural networks using Python and Machine Learning.\n- Manipulated data using Pandas, Numpy, SQL.\n- Created deep learning models in TensorFlow and Keras.\n- Presented insights using Tableau and Statistics.\n\nEDUCATION\nM.S. Data Science",
  },
  {
    name: '3_DevOps_Cloud_Engineer.pdf',
    content: "EXPERIENCE\nCloud Engineer | ServerSys\n- Automated deploying using Docker and Kubernetes.\n- Built pipelines using Jenkins, CI/CD, and bash scripting.\n- Managed infrastructure on AWS and Linux.\n- Configured cloud networks via Azure and GCP.\n\nEDUCATION\nB.S. IT Management",
  },
  {
    name: '4_FullStack_Generalist.pdf',
    content: "EXPERIENCE\nFullStack Engineer | TechSolutions\n- Developed applications using JavaScript, Node, and Express.\n- Designed database schemas in MongoDB and PostgreSQL.\n- Built frontends using React, HTML, CSS.\n- Created robust backend API systems.\n\nEDUCATION\nB.A. Software Engineering",
  }
];

if (!fs.existsSync('../Sample_Resumes')) {
  fs.mkdirSync('../Sample_Resumes');
}

async function createPDFs() {
  for (let r of resumes) {
    await new Promise((resolve) => {
      const doc = new PDFDocument({ compress: false });
      const writeStream = fs.createWriteStream(path.join('../Sample_Resumes', r.name));
      doc.pipe(writeStream);
      doc.fontSize(14).text(r.content);
      doc.end();
      writeStream.on('finish', resolve);
    });
    console.log("Generated: " + r.name);
  }
}

createPDFs().then(() => console.log('All resumes regenerated successfully!'));
