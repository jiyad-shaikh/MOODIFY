// src/features/camera/services/camera.service.js

export async function startCamera(videoElement) {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({
            video: {
                width: 640,
                height: 480,
                facingMode: "user"
            },
            audio: false
        });

        videoElement.srcObject = stream;

        await videoElement.play();

        return stream;

    } catch (error) {
        console.error(error);
        throw error;
    }
}

export function stopCamera(stream) {
    if (!stream) return;

    stream.getTracks().forEach(track => track.stop());
}