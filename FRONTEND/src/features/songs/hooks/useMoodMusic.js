// frontend/src/hooks/useMoodMusic.js
import { useState, useEffect, useCallback } from "react";
import { fetchTracksByMood } from "../services/musicService";

export function useMoodMusic(detectedMood) {
  const [tracks, setTracks] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(false);

  const loadTracks = useCallback(async (mood) => {
    setLoading(true);
    const result = await fetchTracksByMood(mood);
    setTracks(result);
    setCurrentIndex(0);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (detectedMood) loadTracks(detectedMood);
  }, [detectedMood, loadTracks]);

  return { tracks, currentTrack: tracks[currentIndex], setCurrentIndex, loading };
}