// frontend/src/components/MoodPlayer.jsx
import { useRef, useEffect } from "react";
import { useMoodMusic } from "../hooks/useMoodMusic";

export default function MoodPlayer({ detectedMood }) {
  const { currentTrack, loading } = useMoodMusic(detectedMood);
  const audioRef = useRef(null);

  useEffect(() => {
    if (currentTrack && audioRef.current) {
      audioRef.current.load();
      audioRef.current.play().catch(() => {
        // browsers block autoplay until user interacts with the page
        console.log("Autoplay blocked — waiting for user interaction");
      });
    }
  }, [currentTrack]);

  if (loading) return <p>Finding songs for your mood...</p>;
  if (!currentTrack) return null;

  return (
    <div className="mood-player">
      <img src={currentTrack.poster} alt={currentTrack.title} width={200} />
      <h3>{currentTrack.title}</h3>
      <p>{currentTrack.artist} — {currentTrack.album}</p>
      <audio ref={audioRef} controls autoPlay src={currentTrack.audioUrl} />
    </div>
  );
}