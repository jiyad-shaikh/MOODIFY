// backend/routes/musicRoutes.js
const express = require("express");
const router = express.Router();
const { fetchMoodTracks } = require("../controllers/musicController");

router.get("/tracks/:mood", fetchMoodTracks);

module.exports = router;