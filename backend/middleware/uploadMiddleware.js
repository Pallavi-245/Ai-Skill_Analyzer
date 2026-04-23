const multer = require('multer');

const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (req, file, cb) => {
    // Accept PDF, DOCX, TXT by mimetype or extension
    const validMimes = [
      'application/pdf', 
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document', // DOCX
      'text/plain' // TXT
    ];
    
    const ext = file.originalname.split('.').pop().toLowerCase();
    const validExts = ['pdf', 'docx', 'txt'];

    if (validMimes.includes(file.mimetype) || validExts.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Only PDF, DOCX, and TXT files are allowed!'), false);
    }
  },
});

module.exports = upload;
