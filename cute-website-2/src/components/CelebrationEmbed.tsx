import React, { useEffect, useState } from "react";
import Confetti from "./Confetti";
import "./CelebrationEmbed.css";

interface Props {
  onComplete?: () => void;
  skipMusic?: boolean;
}

export default function CelebrationEmbed({ onComplete, skipMusic = true }: Props) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showButtons, setShowButtons] = useState(false);
  const [activated, setActivated] = useState({
    lights: false,
    music: false,
    decorate: false,
    balloons: false,
  });
  const [lightsOn, setLightsOn] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const slides = [
    { icon: "✨", text: "It's Your Special Day!" },
    { icon: "✨", text: "Do you wanna see what I made??" },
    { icon: "✨", text: "Have a look at it!" },
  ];

  useEffect(() => {
    if (currentSlide >= slides.length) {
      setShowButtons(true);
    }
  }, [currentSlide]);

  const handleNext = () => setCurrentSlide((s) => s + 1);

  useEffect(() => {
    if (skipMusic) {
      setActivated((p) => ({ ...p, music: true }));
    }
  }, [skipMusic]);

  const handleActivate = (key: keyof typeof activated) => {
    if (activated[key]) return;
    setActivated((p) => ({ ...p, [key]: true }));

    if (key === "lights") {
      setLightsOn(true);
    }

    if (key === "balloons") {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3500);
    }

    if (key === "message") {
      setTimeout(() => {
        if (onComplete) onComplete();
      }, 400);
    }
  };

  return (
    <div className={`celebration-embed ${lightsOn ? "lights-on" : ""}`}>
      {showConfetti && <Confetti />}

      {!showButtons ? (
        <div className="slides-container">
          <div className="slide-content">
            <div className="slide-icon">{slides[Math.min(currentSlide, slides.length - 1)].icon}</div>
            <h2 className="slide-text">{slides[Math.min(currentSlide, slides.length - 1)].text}</h2>
            <button className="next-button" onClick={handleNext}>
              {currentSlide < slides.length - 1 ? "Next" : "Let's Go! 🎉"}
            </button>
          </div>
        </div>
      ) : (
        <div className="celebration-buttons">
          <h2>Let's Celebrate! 🎉</h2>
          <p>Click the buttons to decorate</p>
          <div className="buttons-grid">
            {!activated.lights && (
              <button className="action-button" onClick={() => handleActivate("lights")}>💡 Turn On the Lights</button>
            )}

            {activated.lights && !activated.music && !skipMusic && (
              <button className="action-button" onClick={() => handleActivate("music")}>🎵 Play Music</button>
            )}

            {activated.music && !activated.decorate && (
              <button className="action-button" onClick={() => handleActivate("decorate")}>🎨 Decorate</button>
            )}

            {activated.decorate && !activated.balloons && (
              <button className="action-button" onClick={() => handleActivate("balloons")}>🎈 Fly the Balloons</button>
            )}

            {activated.balloons && (
              <button className="action-button" onClick={() => handleActivate("message" as any)}>💌 Well, I Have a Message for You</button>
            )}
          </div>
        </div>
      )}

      <style>{`
        .celebration-embed { padding: 40px; display:flex; align-items:center; justify-content:center; min-height:60vh; }
        .slides-container { text-align:center; }
        .slide-icon { font-size:48px; }
        .slide-text { font-size:22px; margin:12px 0; }
        .next-button { background:#f04299;color:white;border:none;padding:10px 18px;border-radius:999px }
        .celebration-buttons { text-align:center }
        .buttons-grid { display:flex; gap:12px; flex-wrap:wrap; justify-content:center; margin-top:12px }
        .action-button { background:#ffd1dc;border:none;padding:10px 14px;border-radius:10px }
        .lights-on { background: linear-gradient(135deg,#1a0a1f,#2d1b3d); color:white }
      `}</style>
    </div>
  );
}
