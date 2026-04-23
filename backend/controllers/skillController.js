const PDFParser = require('pdf2json');
const fs = require('fs');
const os = require('os');
const path = require('path');
const mammoth = require('mammoth');
const aiService = require('../services/aiService');
const AnalysisHistory = require('../models/AnalysisHistory');

exports.inputManualSkills = async (req, res) => {
  try {
    const { skills } = req.body; // Array of { skill: 'Python', proficiency: 80 }
    if (!skills || !Array.isArray(skills)) {
      return res.status(400).json({ message: 'Invalid skill data' });
    }

    // Process manual inputs
    const analysis = aiService.extractData("", skills);
    
    // Create new analysis history
    const history = await AnalysisHistory.create({
      user: req.user._id,
      filename: "Manual Input",
      extractedSkills: analysis.extractedSkills,
      manualSkills: analysis.manualSkills,
      strengths: analysis.strengths,
      moderate: analysis.moderate,
      weaknesses: analysis.weaknesses,
      recommendations: analysis.recommendations,
      distribution: analysis.distribution
    });

    res.status(201).json(history);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.uploadResume = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

    let text = "";
    if (req.file.mimetype === 'application/pdf') {
      try {
        const tempFilePath = path.join(os.tmpdir(), `upload_${Date.now()}.pdf`);
        fs.writeFileSync(tempFilePath, req.file.buffer);
        text = await new Promise((resolve, reject) => {
            let pdfParser = new PDFParser(null, 1);
            pdfParser.on("pdfParser_dataError", errData => reject(errData.parserError));
            pdfParser.on("pdfParser_dataReady", () => {
                resolve(pdfParser.getRawTextContent());
            });
            pdfParser.loadPDF(tempFilePath);
        });
        fs.unlinkSync(tempFilePath);
      } catch (pdfErr) {
        throw new Error("PDF parsing failed. Please save/export your resume as a .DOCX or .TXT file and try again for 100% Guaranteed Success!");
      }
    } else if (req.file.originalname.endsWith('.docx')) {
      const docxData = await mammoth.extractRawText({ buffer: req.file.buffer });
      text = docxData.value;
    } else if (req.file.mimetype === 'text/plain' || req.file.originalname.endsWith('.txt')) {
      text = req.file.buffer.toString('utf-8');
    }

    // Process with AI
    // We can also pass previously saved manual skills here if we want to combine, but let's keep it simple
    const analysis = aiService.extractData(text, []); 

    const history = await AnalysisHistory.create({
      user: req.user._id,
      filename: req.file.originalname,
      extractedSkills: analysis.extractedSkills,
      manualSkills: [], // Resets if uploading fresh resume
      strengths: analysis.strengths,
      moderate: analysis.moderate,
      weaknesses: analysis.weaknesses,
      recommendations: analysis.recommendations,
      distribution: analysis.distribution
    });

    res.status(201).json(history);
  } catch (err) {
    console.error("DEBUG ERROR: ", err);
    res.status(500).json({ message: 'Error processing resume', details: err.message, stack: err.stack });
  }
};
