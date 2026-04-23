const AnalysisHistory = require('../models/AnalysisHistory');

const getLatestHistory = async (userId) => {
  return await AnalysisHistory.findOne({ user: userId }).sort({ createdAt: -1 });
};

exports.getSkills = async (req, res) => {
  try {
    const history = await getLatestHistory(req.user._id);
    if (!history) return res.json({ message: 'No analysis found' });
    res.json({
        extracted: history.extractedSkills,
        manual: history.manualSkills,
        strengths: history.strengths,
        moderate: history.moderate
    });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.getCareers = async (req, res) => {
  try {
    const history = await getLatestHistory(req.user._id);
    if (!history) return res.json({ message: 'No analysis found' });
    res.json(history.recommendations);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.getGaps = async (req, res) => {
  try {
    const history = await getLatestHistory(req.user._id);
    if (!history) return res.json({ message: 'No analysis found' });
    res.json({ weaknesses: history.weaknesses });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.getUserHistory = async (req, res) => {
  try {
    // Return all histories
    const history = await AnalysisHistory.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(history);
  } catch (err) { res.status(500).json({ message: err.message }); }
};
