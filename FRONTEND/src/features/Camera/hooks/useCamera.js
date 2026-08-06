import { useEffect, useRef, useState } from "react";
import { startCamera, stopCamera } from "../services/camera.services";

export default function useCamera() {

    const videoRef = useRef(null);
    const streamRef = useRef(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        if (!videoRef.current) return;

        let cancelled = false;

        async function initializeCamera() {

            try {

                const stream = await startCamera(videoRef.current);

                if (cancelled) return;

                streamRef.current = stream;

            } catch (err) {

                console.error(err);

                setError(err.message);

            } finally {

                setLoading(false);

            }

        }

        initializeCamera();

        return () => {

            cancelled = true;

            stopCamera(streamRef.current);

        };

    }, [videoRef.current]);

    return {
        videoRef,
        loading,
        error
    };

}