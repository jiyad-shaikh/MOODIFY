import { useEffect, useRef, useState } from "react";
import {
  FaceLandmarker,
  FilesetResolver,
  DrawingUtils,
} from "@mediapipe/tasks-vision";

export default function FaceDetector() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const latestBlendshapesRef = useRef(null);

  const [loading, setLoading] = useState(true);
  const [expression, setExpression] = useState("Click 'Detect Emotion'");

  useEffect(() => {
    let faceLandmarker;
    let stream;

    async function initialize() {
      try {
        // -----------------------------
        // Start Camera
        // -----------------------------
        stream = await navigator.mediaDevices.getUserMedia({
          video: {
            width: 640,
            height: 480,
            facingMode: "user",
          },
        });

        videoRef.current.srcObject = stream;

        await new Promise((resolve) => {
          videoRef.current.onloadedmetadata = () => {
            videoRef.current.play();
            resolve();
          };
        });

        // -----------------------------
        // Load MediaPipe
        // -----------------------------
        const vision = await FilesetResolver.forVisionTasks(
          "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision/wasm"
        );

        faceLandmarker = await FaceLandmarker.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath:
              "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task",
            delegate: "GPU",
          },
          runningMode: "VIDEO",
          numFaces: 1,
          outputFaceBlendshapes: true,
          outputFacialTransformationMatrixes: false,
        });

        setLoading(false);

        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        const drawingUtils = new DrawingUtils(ctx);

        function detect() {
          if (!videoRef.current) return;

          canvas.width = videoRef.current.videoWidth;
          canvas.height = videoRef.current.videoHeight;

          const result = faceLandmarker.detectForVideo(
            videoRef.current,
            performance.now()
          );

          ctx.clearRect(0, 0, canvas.width, canvas.height);

          // -----------------------------
          // Draw Landmarks
          // -----------------------------
          if (result.faceLandmarks.length > 0) {
            for (const landmarks of result.faceLandmarks) {
              drawingUtils.drawConnectors(
                landmarks,
                FaceLandmarker.FACE_LANDMARKS_TESSELATION,
                {
                  color: "#00FF00",
                  lineWidth: 1,
                }
              );

              drawingUtils.drawLandmarks(landmarks, {
                color: "#FF0000",
                radius: 1,
              });
            }
          }

          // -----------------------------
          // Store Blendshapes ONLY
          // -----------------------------
          if (result.faceBlendshapes.length > 0) {
            latestBlendshapesRef.current =
              result.faceBlendshapes[0].categories;
          } else {
            latestBlendshapesRef.current = null;
          }

          animationRef.current = requestAnimationFrame(detect);
        }

        detect();
      } catch (err) {
        console.error(err);
      }
    }

    initialize();

    return () => {
      cancelAnimationFrame(animationRef.current);

      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }

      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
    };
  }, []);

  // -------------------------------------
  // Detect Emotion on Button Click
  // -------------------------------------
  const detectEmotion = () => {
    const shapes = latestBlendshapesRef.current;

    if (!shapes) {
      setExpression("No Face Detected");
      return;
    }

    const score = (name) =>
      shapes.find((s) => s.categoryName === name)?.score ?? 0;

    const smile =
      score("mouthSmileLeft") +
      score("mouthSmileRight");

    const frown =
      score("mouthFrownLeft") +
      score("mouthFrownRight");

    const jaw = score("jawOpen");

    const browUp = score("browInnerUp");

    const browDown =
      score("browDownLeft") +
      score("browDownRight");

    let emotion = "😐 Neutral";

    if (smile > 0.2) {
      emotion = "😊 Happy";
    } else if (jaw > 0.2 && browUp > 0.2) {
      emotion = "😲 Surprise";
    } else if (frown > 0.0001) {
      emotion = "😢 Sad";
    } else if (browDown > 0.9) {
      emotion = "😠 Angry";
    }

    setExpression(emotion);

    console.log({
      smile,
      frown,
      jaw,
      browUp,
      browDown,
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
          onClick={detectEmotion}
          style={{
            padding: "10px 20px",
            fontSize: "18px",
            cursor: "pointer",
            marginBottom: "20px",
          }}
        >
          Detect Emotion
        </button>

        <h2>{expression}</h2>
      </div>
    </div>
  );
}