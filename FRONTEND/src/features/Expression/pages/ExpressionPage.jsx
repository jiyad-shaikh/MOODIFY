// ExpressionPage.jsx
import React, { useState } from 'react'
import FaceDetector from '../components/FaceDetector'
import MoodPlayer from '../../songs/components/MoodPlayer'

const ExpressionPage = () => {
  const [detectedMood, setDetectedMood] = useState(null);

  return (
    <div>
      <FaceDetector onMoodDetected={setDetectedMood} />
      <MoodPlayer detectedMood={detectedMood} />
    </div>
  )
}

export default ExpressionPage