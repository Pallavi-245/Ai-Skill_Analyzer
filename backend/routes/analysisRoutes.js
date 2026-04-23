const express = require('express');
const router = express.Router();
const { getSkills, getCareers, getGaps, getUserHistory } = require('../controllers/analysisController');
const { protect } = require('../middleware/authMiddleware');

router.get('/skills', protect, getSkills);
router.get('/careers', protect, getCareers);
router.get('/gaps', protect, getGaps);
router.get('/history', protect, getUserHistory); // Replaces the old /user/history requirement essentially

module.exports = router;
