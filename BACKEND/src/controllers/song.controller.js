// backend/controllers/musicController.js
const { getTracksByMood } = require("../services/jamendoService");

async function fetchMoodTracks(req, res) {
  try {
    const { mood } = req.params;
    const tracks = await getTracksByMood(mood);
    res.json({ success: true, tracks });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to fetch tracks" });
  }
}

module.exports = { fetchMoodTracks };