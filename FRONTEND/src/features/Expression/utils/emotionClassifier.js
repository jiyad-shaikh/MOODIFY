export function detectEmotion(latestBlendshapesRef, setExpression) {
  const shapes = latestBlendshapesRef.current;

  if (!shapes) {
    setExpression({ label: "No Face Detected", mood: null });
    return;
  }

  const score = (name) =>
    shapes.find((s) => s.categoryName === name)?.score ?? 0;

  const smile = score("mouthSmileLeft") + score("mouthSmileRight");
  const frown = score("mouthFrownLeft") + score("mouthFrownRight");
  const jaw = score("jawOpen");
  const browUp = score("browInnerUp");
  const browDown = score("browDownLeft") + score("browDownRight");

  let label = "😐 Neutral";
  let mood = "neutral";

  if (smile > 0.2) {
    label = "😊 Happy";
    mood = "happy";
  } else if (jaw > 0.2 && browUp > 0.2) {
    label = "😲 Surprise";
    mood = "surprised"; // matches your moodToTags key
  } else if (frown > 0.0001) {
    label = "😢 Sad";
    mood = "sad";
  } else if (browDown > 0.9) {
    label = "😠 Angry";
    mood = "angry";
  }

  setExpression({ label, mood });

  console.log({ smile, frown, jaw, browUp, browDown });
}