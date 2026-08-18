// ExpressionPage.jsx
import React, { useState } from 'react'
import FaceDetector from '../components/FaceDetector'
import MoodPlayer from '../../songs/components/MoodPlayer'

const ExpressionPage = () => {
  const [detectedMood, setDetectedMood] = useState(null);

  return (
    <div className='expression-page'>
      <FaceDetector onMoodDetected={setDetectedMood} />
      <MoodPlayer detectedMood={detectedMood} />
    </div>
  )
}

export default ExpressionPage