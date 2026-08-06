// src/features/expression/services/mediapipe.service.js

import {
    FilesetResolver,
    FaceLandmarker
} from "@mediapipe/tasks-vision";

let faceLandmarker = null;

export async function initializeFaceLandmarker() {

    if (faceLandmarker) {
        return faceLandmarker;
    }

    const vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision/wasm"
    );

    faceLandmarker = await FaceLandmarker.createFromOptions(
        vision,
        {
            baseOptions: {
                modelAssetPath:
                    "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task"
            },

            runningMode: "VIDEO",

            outputFaceBlendshapes: true,

            outputFacialTransformationMatrixes: true,

            numFaces: 1
        }
    );

    return faceLandmarker;
}