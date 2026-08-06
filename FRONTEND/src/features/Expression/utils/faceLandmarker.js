    import {
      FaceLandmarker,
      FilesetResolver,
      DrawingUtils,
    } from "@mediapipe/tasks-vision";

    export async function initialize( videoRef, canvasRef, animationRef, latestBlendshapesRef, setLoading, streamRef) {
      try {
        // -----------------------------
        // Start Camera
        // -----------------------------
        streamRef.current = await navigator.mediaDevices.getUserMedia({
          video: {
            width: 640,
            height: 480,
            facingMode: "user",
          },
        });

        videoRef.current.srcObject = streamRef.current;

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

        const faceLandmarker = await FaceLandmarker.createFromOptions(vision, {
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


