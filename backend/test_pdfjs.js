const fs = require('fs');
const pdfjsLib = require('pdfjs-dist/legacy/build/pdf.js');

async function extractText(buffer) {
  const doc = await pdfjsLib.getDocument({ data: new Uint8Array(buffer) }).promise;
  let text = '';
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const content = await page.getTextContent();
    const strings = content.items.map(item => item.str);
    text += strings.join(' ') + '\n';
  }
  return text;
}

const buffer = fs.readFileSync('../Sample_Resumes/1_Frontend_React_Developer.pdf');
extractText(buffer).then(text => {
  console.log("Extraction complete.", text.length);
  console.log(text.substring(0, 100));
}).catch(console.error);
