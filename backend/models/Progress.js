const mongoose = require('mongoose');

const ProgressSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  overallLearningProgress: { type: Number, default: 0 },
  completedMilestones: [String],
  customTasks: [String],
  skillCompletionPercentage: { type: Number, default: 0 },
  updatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Progress', ProgressSchema);
