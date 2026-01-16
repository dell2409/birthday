import React, { useEffect, useState } from 'react';

interface CountdownProps {
  onBirthdayReached?: () => void;
  birthdayReached?: boolean;
}

export default function Countdown({ onBirthdayReached, birthdayReached }: CountdownProps) {
  const [time, setTime] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [prevTime, setPrevTime] = useState<{ hours: number | null; minutes: number | null; seconds: number | null }>({ hours: null, minutes: null, seconds: null });
  const [reached, setReached] = useState(false);

  useEffect(() => {
    if (birthdayReached) return;

    // ═══════════════════════════════════════════════════════════════
    // 🎂 SET YOUR BIRTHDAY DATE & TIME HERE 🎂
    // ═══════════════════════════════════════════════════════════════
    const targetDate = new Date("2026-01-16T18:19:00");

    const updateCountdown = () => {
      const now = new Date();
      const diff = Math.max(0, targetDate.getTime() - now.getTime());

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setTime({ hours, minutes, seconds });

      if (diff <= 0 && !birthdayReached) {
        // mark reached and stop updating; don't auto-start the celebration
        setReached(true);
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [onBirthdayReached, birthdayReached]);

  useEffect(() => {
    setPrevTime(time);
  }, [time]);

  const Digit: React.FC<{ value: number; label: string; prevValue: number | null }> = ({ value, label, prevValue }) => {
    const shouldFlip = prevValue !== null && prevValue !== value;

    return (
      <div style={{ margin: '0 10px', textAlign: 'center' }}>
        <div className={`card ${shouldFlip ? 'flip' : ''}`} style={{ width: 96, height: 96, borderRadius: 16, background: 'linear-gradient(180deg,#fff,#fff8fb)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 30px rgba(219,39,119,0.12)', border: '1px solid rgba(219,39,119,0.06)' }}>
          <div className="text" style={{ fontFamily: 'monospace', fontSize: 36, color: '#db2777', fontWeight: 700 }}>{String(value).padStart(2, '0')}</div>
        </div>
        <div style={{ marginTop: 8, fontSize: 13, color: '#9f7a97', fontWeight: 600 }}>{label}</div>
      </div>
    );
  };

  if (birthdayReached) {
    return (
      <section style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(180deg,#fff,#ffeef5)' }}>
        <div style={{ background: 'white', padding: 24, borderRadius: 12, boxShadow: '0 10px 30px rgba(0,0,0,0.12)' }}>
          <div style={{ fontSize: 20, fontWeight: 700 }}>🎉 It's Your Birthday! 🎉</div>
        </div>
      </section>
    );
  }

  const targetDate = new Date("2026-01-15T00:00:00");

  return (
    <section style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(180deg,#fff6fb,#fff1f6)' }}>
      <div style={{ background: 'linear-gradient(180deg,#ffffff,#fff7fb)', padding: 28, borderRadius: 18, boxShadow: '0 20px 60px rgba(219,39,119,0.12)', display: 'flex', flexDirection: 'column', alignItems: 'center', width: 'min(92%,720px)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ fontSize: 22, fontWeight: 800, color: '#7c2d47' }}>✨💕Countdown for  Birthday💕✨</div>
        </div>

  

        <div style={{ display: 'flex', marginTop: 18, alignItems: 'center', justifyContent: 'center' }}>
          <Digit value={time.hours} label="Hours" prevValue={prevTime.hours} />
          <div style={{ alignSelf: 'flex-end', fontSize: 36, color: '#eab0c7', margin: '0 6px', fontWeight: 700 }}>:</div>
          <Digit value={time.minutes} label="Minutes" prevValue={prevTime.minutes} />
          <div style={{ alignSelf: 'flex-end', fontSize: 36, color: '#eab0c7', margin: '0 6px', fontWeight: 700 }}>:</div>
          <Digit value={time.seconds} label="Seconds" prevValue={prevTime.seconds} />
        </div>

        {reached ? (
          <button
            onClick={() => onBirthdayReached && onBirthdayReached()}
            title="Begin the celebration"
            style={{ marginTop: 20, padding: '12px 18px', borderRadius: 12, background: 'linear-gradient(90deg,#db2777,#f472b6)', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 800, boxShadow: '0 8px 30px rgba(219,39,119,0.18)' }}
          >
            🥳Let's Begin Celebration🥳
          </button>
        ) : (
          <div style={{ marginTop: 18, color: '#b87b99' }}>The celebration will be available when the timer reaches zero.</div>
        )}

        <style>{`
          .card { transition: transform 420ms cubic-bezier(.22,.9,.49,1), box-shadow 420ms; }
          .card.flip { transform: translateY(-6px) rotateX(8deg); box-shadow: 0 18px 40px rgba(219,39,119,0.16); }
          @media (max-width: 640px) { .card { width: 72px !important; height: 72px !important; } }
        `}</style>
      </div>
    </section>
  );
}
