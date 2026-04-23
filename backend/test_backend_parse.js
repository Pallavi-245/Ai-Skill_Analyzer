const fs = require('fs');
const os = require('os');
const path = require('path');
const mammoth = require('mammoth');
const aiService = require('./services/aiService');
require('dotenv').config();

async function testParse() {
  try {
    const buffer = fs.readFileSync('../Sample_Resumes/1_Frontend_React_Developer.pdf');
    console.log("File loaded. Buffer size:", buffer.length);
    
    // Simulate what multer does
    const file = {
      mimetype: 'application/pdf',
      buffer: buffer,
      originalname: '1_Frontend_React_Developer.pdf'
    };

    let text = "";
    if (file.mimetype === 'application/pdf') {
        const PDFParser = require("pdf2json");
        const tempFilePath = path.join(os.tmpdir(), `temp_${Date.now()}.pdf`);
        fs.writeFileSync(tempFilePath, file.buffer);
        
        text = await new Promise((resolve, reject) => {
            let pdfParser = new PDFParser(null, 1);
            pdfParser.on("pdfParser_dataError", errData => reject(errData.parserError) );
            pdfParser.on("pdfParser_dataReady", pdfData => {
                resolve(pdfParser.getRawTextContent());
            });
            pdfParser.loadPDF(tempFilePath);
        });
        fs.unlinkSync(tempFilePath);
    }
    
    console.log("Extracted Text Length:", text.length);
    console.log("Extracted Snippet:", text.substring(0, 100));

    // Process with AI
    const analysis = aiService.extractData(text, []); 
    console.log("AI Analysis output:", JSON.stringify(analysis).substring(0, 200));

    console.log("✅ Everything worked locally!");
  } catch(e) {
    console.error("❌ CRASH: ", e);
  }
}

testParse();
