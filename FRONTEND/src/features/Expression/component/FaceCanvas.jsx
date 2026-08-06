// src/features/expression/components/FaceCanvas.jsx

export default function FaceCanvas({ canvasRef }) {
    return (
        <canvas
            ref={canvasRef}
            style={{
                position: "absolute",
                top: 0,
                left: 0,
                pointerEvents: "none"
            }}
        />
    );
}