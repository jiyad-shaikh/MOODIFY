// src/features/expression/services/drawing.service.js

export function drawFaceMesh(canvas, video, landmarks) {

    if (!canvas || !video || !landmarks) return;

    const ctx = canvas.getContext("2d");

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#00ff00";

    landmarks.forEach(point => {

        const x = point.x * canvas.width;

        const y = point.y * canvas.height;

        ctx.beginPath();

        ctx.arc(x, y, 1.5, 0, Math.PI * 2);

        ctx.fill();

    });

}