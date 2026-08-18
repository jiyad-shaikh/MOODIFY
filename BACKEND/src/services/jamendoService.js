// backend/services/jamendoService.js
const axios = require("axios");
const moodToTags = require("../config/moodMap");

const BASE_URL = "https://api.jamendo.com/v3.0/tracks/";
const CLIENT_ID = process.env.JAMENDO_CLIENT_ID; 

async function getTracksByMood(mood, limit = 10) {
  const tags = moodToTags[mood] || "chill";

  const { data } = await axios.get(BASE_URL, {
    params: {
      client_id: CLIENT_ID,
      format: "json",
      limit,
      fuzzytags: tags,      // matches tracks tagged with these moods/genres
      audioformat: "mp32",  // mp3 stream
      include: "musicinfo", // extra metadata like tags/genre
      order: "popularity_total", // better quality results
    },
  });

  // Shape the response so frontend gets exactly what it needs
  return data.results.map((track) => ({
    id: track.id,
    title: track.name,
    artist: track.artist_name,
    album: track.album_name,
    poster: track.image,
    audioUrl: track.audio,
    duration: track.duration,
  }));
}

module.exports = { getTracksByMood };