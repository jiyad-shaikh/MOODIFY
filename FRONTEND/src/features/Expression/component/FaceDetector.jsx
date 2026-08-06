import useCamera from "../../camera/hooks/useCamera";
import useFaceLandmarker from "../hooks/useFaceLandmarker";
import FaceCanvas from "./FaceCanvas";

export default function FaceDetector() {

    const {
        videoRef,
        loading: cameraLoading,
        error
    } = useCamera();

    const {
        loading: modelLoading,
        canvasRef
    } = useFaceLandmarker(videoRef);

    
    return (
    <>
        {error && <h2>{error}</h2>}

        {(cameraLoading || modelLoading) && (
            <h2>Loading...</h2>
        )}

        <div
            style={{
                position: "relative",
                width: 700
            }}
        >
            <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                width={700}
            />

            <FaceCanvas canvasRef={canvasRef} />
        </div>
    </>
);

}