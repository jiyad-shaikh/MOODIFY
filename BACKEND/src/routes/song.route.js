// backend/routes/musicRoutes.js
const express = require("express");
const router = express.Router();
const { fetchMoodTracks } = require("../controllers/song.controller");

router.get("/tracks/:mood", fetchMoodTracks);

module.exports = router;