import { useEffect, useState } from "react";

import { useRef } from "react";

import { initializeFaceLandmarker } from "../services/mediapipe.service";
import { drawFaceMesh } from "../services/drawing.service";
export default function useFaceLandmarker(videoRef) {

    const [landmarker, setLandmarker] = useState(null);

    const [loading, setLoading] = useState(true);

    const [results, setResults] = useState(null);

    const canvasRef = useRef(null);

    useEffect(() => {

        async function loadModel() {

            const detector = await initializeFaceLandmarker();

            setLandmarker(detector);

            setLoading(false);

        }

        loadModel();

    }, []);

    useEffect(() => {

        if (!landmarker) return;

        if (!videoRef.current) return;

        let animationFrameId;

        function detect() {

            if (videoRef.current.readyState >= 2) {

                const detectionResults =
                    landmarker.detectForVideo(
                        videoRef.current,
                        performance.now()
                    );

                setResults(detectionResults);

                if (detectionResults.faceLandmarks.length > 0) {

                    drawFaceMesh(
                        canvasRef.current,
                        videoRef.current,
                        detectionResults.faceLandmarks[0]
                    );

                }

            }

            animationFrameId =
                requestAnimationFrame(detect);

        }

        detect();

        return () =>
            cancelAnimationFrame(animationFrameId);

    }, [landmarker, videoRef]);

    return {

        loading,

        results,

        canvasRef

    };

}