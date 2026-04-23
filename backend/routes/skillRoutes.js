const express = require('express');
const router = express.Router();
const { inputManualSkills, uploadResume } = require('../controllers/skillController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.post('/input', protect, inputManualSkills);
router.post('/upload-resume', protect, upload.single('resume'), uploadResume);

module.exports = router;
