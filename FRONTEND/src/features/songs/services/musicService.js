// frontend/src/services/musicService.js
import axios from "axios";

const API_BASE = "http://localhost:3000/api/song"; // or your env var

export const fetchTracksByMood = async (mood) => {
  const { data } = await axios.get(`${API_BASE}/tracks/${mood}`);
  return data.tracks;
};
