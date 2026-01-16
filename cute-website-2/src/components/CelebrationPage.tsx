import React, { useEffect, useState } from "react";
import { gsap } from "gsap";
import Confetti from "./Confetti";
import "./CelebrationPage.css";

type Props = {
  onComplete?: () => void;
  musicPlayerRef?: React.RefObject<HTMLAudioElement>;
  skipMusic?: boolean;
  startAtButtons?: boolean;
};

export default function CelebrationPage({ onComplete, musicPlayerRef, skipMusic = false }: Props) {
  const { startAtButtons = false } = arguments[0] as Props;
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showButtons, setShowButtons] = useState(false);
  const [activatedButtons, setActivatedButtons] = useState({
    lights: false,
    music: false,
    decorate: false,
    balloons: false,
    message: false,
  });
  const [lightsOn, setLightsOn] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const slides = [
    { icon: "✨", text: "It's Your Special Day Yeyey!" },
    { icon: "✨", text: "Do you wanna see what I made??", type: "question" },
    { icon: "✨", text: "Have a look at it, friend!" },
  ];

  useEffect(() => {
    if (startAtButtons) {
      setCurrentSlide(slides.length);
      setShowButtons(true);
      return;
    }
    if (currentSlide < slides.length - 1) return;
    // show buttons after slides complete
    setTimeout(() => setShowButtons(true), 300);
  }, [currentSlide, startAtButtons]);

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      gsap.to(".slide-content", {
        opacity: 0,
        y: -30,
        duration: 0.35,
        onComplete: () => setCurrentSlide((s) => s + 1),
      });
    } else {
      gsap.to(".slides-container", {
        opacity: 0,
        scale: 0.96,
        duration: 0.45,
        onComplete: () => setShowButtons(true),
      });
    }
  };

  const handleAnswer = (value: string) => {
    if (value === "no") {
      gsap.to(".question-options", { x: -20, duration: 0.08, yoyo: true, repeat: 6 });
    } else {
      handleNext();
    }
  };

  const showLightsButton = true;
  const showMusicButton = activatedButtons.lights && !skipMusic;
  const showDecorateButton = activatedButtons.music;
  const showBalloonsButton = activatedButtons.decorate;
  const showMessageButton = activatedButtons.balloons;

  useEffect(() => {
    if (showButtons) {
      gsap.fromTo(
        ".celebration-buttons",
        { opacity: 0, scale: 0.92 },
        { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.7)" }
      );
    }
  }, [showButtons]);

  useEffect(() => {
    if (skipMusic) setActivatedButtons((p) => ({ ...p, music: true }));
  }, [skipMusic]);

  // If music becomes active (including via skipMusic), ensure its decoration is revealed
  useEffect(() => {
    if (!activatedButtons.music) return;
    const decoration = document.querySelector(`.decoration-music`);
    if (decoration) {
      gsap.fromTo(decoration, { opacity: 0 }, { opacity: 1, duration: 1.1, ease: "power2.out" });
    }
  }, [activatedButtons.music]);

  const handleButtonClick = (buttonType: keyof typeof activatedButtons) => {
    if (activatedButtons[buttonType]) return;
    const button = document.querySelector(`[data-button="${buttonType}"]`);
    if (button) gsap.to(button, { scale: 0.96, duration: 0.08, yoyo: true, repeat: 1 });
    setActivatedButtons((prev) => ({ ...prev, [buttonType]: true }));

    if (buttonType === "lights") {
      setLightsOn(true);
      gsap.to(".celebration-page", { background: "linear-gradient(135deg, #1a0a1f 0%, #2d1b3d 50%, #1f0f29 100%)", duration: 1.4 });
      return;
    }

    if (buttonType === "music") {
      if (musicPlayerRef && musicPlayerRef.current) musicPlayerRef.current.play();
    }

    setTimeout(() => {
      const decoration = document.querySelector(`.decoration-${buttonType}`);
      if (decoration) {
        if (buttonType === "decorate") {
          gsap.fromTo(decoration, { opacity: 0, y: 100 }, { opacity: 1, y: 0, duration: 1, ease: "power2.out" });
        } else if (buttonType === "music") {
          gsap.fromTo(decoration, { opacity: 0 }, { opacity: 1, duration: 1.1, ease: "power2.out" });
        } else if (buttonType === "balloons") {
          setShowConfetti(true);
          setTimeout(() => setShowConfetti(false), 4200);
          gsap.fromTo(decoration, { opacity: 0, y: 300 }, { opacity: 1, y: 0, duration: 2, ease: "power2.out" });
        } else {
          gsap.fromTo(decoration, { opacity: 0, scale: 0, rotation: -180 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.8, ease: "back.out(1.7)" });
        }
      }
    }, 220);

    if (buttonType === "message") {
      setTimeout(() => { if (onComplete) onComplete(); }, 1200);
    }
  };

  return (
    <div className={`celebration-page ${lightsOn ? "lights-on" : ""}`}>
      {showConfetti && <Confetti />}

      <div className="floating-hearts-bg">
        {Array.from({ length: 15 }).map((_, i) => (
          <div key={i} className="heart-float" style={{ left: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 5}s`, animationDuration: `${8 + Math.random() * 4}s` }}>
            💗
          </div>
        ))}
      </div>

      {!showButtons && (
        <div className="slides-container">
          <div className="slide-content">
            <div className="slide-icon">{slides[currentSlide].icon}</div>
            <h2 className="slide-text">{slides[currentSlide].text}</h2>

            {slides[currentSlide].type === "question" ? (
              <div className="question-options">
                <button className="option-button yes-button" onClick={() => handleAnswer("yes")}>Yes!</button>
                <button className="option-button no-button" onClick={() => handleAnswer("no")}>No</button>
              </div>
            ) : (
              <button className="next-button" onClick={handleNext}>{currentSlide < slides.length - 1 ? "Next" : "Let's Go! 🎉"}</button>
            )}
          </div>

          <div className="slide-progress">
            {slides.map((_, index) => (
              <div key={index} className={`progress-dot ${index === currentSlide ? "active" : ""} ${index < currentSlide ? "completed" : ""}`} />
            ))}
          </div>
        </div>
      )}

      {showButtons && (
        <>
          <div className="celebration-buttons">
            <h2 className="celebration-title">Let's Celebrate! 🎉</h2>
            <p className="celebration-subtitle">Click the buttons to decorate</p>

            <div className="buttons-grid">
              {showLightsButton && !activatedButtons.lights && (
                <button className="action-button lights-button" data-button="lights" onClick={() => handleButtonClick("lights")}>💡 Turn On the Lights</button>
              )}

              {showMusicButton && !activatedButtons.music && (
                <button className="action-button music-button" data-button="music" onClick={() => handleButtonClick("music")}>🎵 Play Music</button>
              )}

              {showDecorateButton && !activatedButtons.decorate && (
                <button className="action-button decorate-button" data-button="decorate" onClick={() => handleButtonClick("decorate")}>🎨 Decorate</button>
              )}

              {showBalloonsButton && !activatedButtons.balloons && (
                <button className="action-button balloons-button" data-button="balloons" onClick={() => handleButtonClick("balloons")}>🎈 Fly the Balloons</button>
              )}

              {showMessageButton && (
                <button className="action-button message-button" data-button="message" onClick={() => handleButtonClick("message")}>💌 Well, I Have a Message for You</button>
              )}
            </div>
          </div>

          <div className="decorations-container">
            {activatedButtons.lights && (
              <div className="decoration-lights string-lights">{[...Array(20)].map((_, i) => <div key={i} className={`light light-${i % 4}`} style={{ left: `${5 + i * 4.5}%`, animationDelay: `${i * 0.1}s` }} />)}</div>
            )}

            {activatedButtons.decorate && (
              <div className="decoration-decorate bunting"><div className="bunting-string">{["H","a","p","p","y"," ","B","i","r","t","h","d","a","y"].map((letter, i) => (<div key={i} className={`bunting-flag flag-${i % 3}`}>{letter}</div>))}</div></div>
            )}

            {activatedButtons.music && (
              <div className="decoration-music cake-container"><div className="cake"><div className="cake-layer layer-3"></div><div className="cake-layer layer-2"></div><div className="cake-layer layer-1"></div><div className="cake-candles">{[...Array(5)].map((_, i) => (<div key={i} className="candle"><div className="flame" /><div className="wick" /></div>))}</div><div className="cake-decoration flower-decoration" /></div></div>
            )}

            {activatedButtons.balloons && (
              <div className="decoration-balloons">{[...Array(8)].map((_, i) => (<div key={i} className={`balloon balloon-${i % 3}`} style={{ left: `${8 + i * 12}%`, animationDelay: `${i * 0.2}s`, animationDuration: `${4 + (i % 3) * 0.5}s` }}><div className="balloon-body" /><div className="balloon-string" /></div>))}</div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
