const mongoose = require('mongoose');

const AnalysisHistorySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  filename: { type: String }, // optional, for manual inputs
  extractedSkills: [String],
  manualSkills: [
    {
      skill: String,
      proficiency: Number
    }
  ],
  strengths: [String],
  moderate: [String],
  weaknesses: [String],
  recommendations: [
    {
      role: String,
      matchPercentage: Number,
      missingSkills: [String],
      learningRoadmap: [String], // Courses/certs/projects suggestions
    },
  ],
  distribution: [
    {
      domain: String,
      score: Number,
    }
  ],
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('AnalysisHistory', AnalysisHistorySchema);
