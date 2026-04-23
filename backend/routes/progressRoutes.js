const express = require('express');
const router = express.Router();
const Progress = require('../models/Progress');
const { protect } = require('../middleware/authMiddleware');

// Get current progress
router.get('/', protect, async (req, res) => {
  try {
    let progress = await Progress.findOne({ user: req.user._id });
    if (!progress) {
      progress = await Progress.create({ user: req.user._id });
    }
    res.json(progress);
  } catch (error) {
    console.error('Error fetching progress:', error);
    res.status(500).json({ message: 'Server error fetching progress' });
  }
});

// Update progress metrics
router.put('/update', protect, async (req, res) => {
  try {
    const { overallLearningProgress, completedMilestones, skillCompletionPercentage, customTasks } = req.body;
    let progress = await Progress.findOne({ user: req.user._id });
    
    if (!progress) {
      progress = new Progress({ user: req.user._id });
    }

    if (overallLearningProgress !== undefined) progress.overallLearningProgress = overallLearningProgress;
    if (completedMilestones !== undefined) progress.completedMilestones = completedMilestones;
    if (customTasks !== undefined) progress.customTasks = customTasks;
    if (skillCompletionPercentage !== undefined) progress.skillCompletionPercentage = skillCompletionPercentage;
    progress.updatedAt = Date.now();

    await progress.save();
    res.json(progress);
  } catch (error) {
    console.error('Error updating progress:', error);
    res.status(500).json({ message: 'Server error updating progress' });
  }
});

module.exports = router;
