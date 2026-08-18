import { useRef, useEffect } from "react";
import { useMoodMusic } from "../hooks/useMoodMusic";
import "../styles/MoodPlayer.css";

export default function MoodPlayer({ detectedMood }) {
  const { currentTrack, loading } = useMoodMusic(detectedMood);
  const audioRef = useRef(null);

  useEffect(() => {
    if (currentTrack && audioRef.current) {
      audioRef.current.load();
      audioRef.current.play().catch(() => {
        console.log("Autoplay blocked — waiting for user interaction");
      });
    }
  }, [currentTrack]);

  if (loading) {
    return (
      <div className="mood-player mood-player--loading">
        <div className="mood-player__spinner" />
        <p>Finding songs for your mood...</p>
      </div>
    );
  }

  if (!currentTrack) return null;

  return (
    <div className="mood-player">
      <img
        className="mood-player__poster"
        src={currentTrack.poster}
        alt={currentTrack.title}
      />

      <div className="mood-player__info">
        <h3 className="mood-player__title">{currentTrack.title}</h3>
        <p className="mood-player__artist">
          {currentTrack.artist} {currentTrack.album && `— ${currentTrack.album}`}
        </p>

        <audio
          ref={audioRef}
          controls
          autoPlay
          src={currentTrack.audioUrl}
          className="mood-player__audio"
        />
      </div>
    </div>
  );
}