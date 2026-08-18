import { useEffect, useRef, useState } from "react";
import { initialize } from "../utils/faceLandmarker";
import { detectEmotion } from "../utils/emotionClassifier";

export default function FaceDetector({ onMoodDetected }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const latestBlendshapesRef = useRef(null);
  const streamRef = useRef(null);
  const lastMoodRef = useRef(null);
  


  const [loading, setLoading] = useState(true);
  const [expression, setExpression] = useState({ label: "Click 'Detect Emotion'", mood: null });
  const [showLandmarks, setShowLandmarks] = useState(false);
  

  useEffect(() => {
    initialize(videoRef, canvasRef, animationRef, latestBlendshapesRef, setLoading, streamRef, showLandmarks);


    return () => {
      cancelAnimationFrame(animationRef.current);

      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }

      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
    };
  }, []);

  const handleDetect = () => {
  detectEmotion(latestBlendshapesRef, ({ label, mood }) => {
    setExpression({ label, mood }); // for UI display

    if (mood && mood !== lastMoodRef.current) {
      lastMoodRef.current = mood;
      onMoodDetected?.(mood); // clean string like "happy", "sad", etc.
    }
  });
};

  return (
    <div
      style={{
        position: "relative",
        width: "640px",
        margin: "30px auto",
      }}
    >
      {loading && <h2>Loading MediaPipe...</h2>}

      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        style={{
          width: "640px",
          borderRadius: "10px",
        }}
      />

      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: "640px",
          height: "480px",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          marginTop: 20,
          textAlign: "center",
        }}
      >
        <button
  className="primary-btn"
  onClick={handleDetect}
  style={{
    padding: "10px 20px",
    fontSize: "18px",
    cursor: "pointer",
    marginBottom: "20px",
  }}
>
  Detect Emotion
</button>

        <h2>{expression.label}</h2>
      </div>
    </div>
  );
}