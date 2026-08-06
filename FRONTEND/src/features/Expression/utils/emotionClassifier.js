    export function detectEmotion(latestBlendshapesRef, setExpression) {
    const shapes = latestBlendshapesRef.current;

    if (!shapes) {
      setExpression("No Face Detected");
      return;
    }

    const score = (name) =>
      shapes.find((s) => s.categoryName === name)?.score ?? 0;

    const smile =
      score("mouthSmileLeft") +
      score("mouthSmileRight");

    const frown =
      score("mouthFrownLeft") +
      score("mouthFrownRight");

    const jaw = score("jawOpen");

    const browUp = score("browInnerUp");

    const browDown =
      score("browDownLeft") +
      score("browDownRight");

    let emotion = "😐 Neutral";

    if (smile > 0.2) {
      emotion = "😊 Happy";
    } else if (jaw > 0.2 && browUp > 0.2) {
      emotion = "😲 Surprise";
    } else if (frown > 0.0001) {
      emotion = "😢 Sad";
    } else if (browDown > 0.9) {
      emotion = "😠 Angry";
    }

    setExpression(emotion);

    console.log({
      smile,
      frown,
      jaw,
      browUp,
      browDown,
    });
  };