'use client';

import { useRef, useState } from 'react';

const FARM_SOUNDS = [
  '/sounds/fart.mp3',
  '/sounds/cow.mp3',
  '/sounds/burp.mp3',
  '/sounds/pig.mp3',
  '/sounds/fart-b.mp3',
  '/sounds/chicken.mp3',
  '/sounds/flies.mp3',
  '/sounds/goat.mp3',
];

export function StinkCloud({ className = '' }: { className?: string }) {
  const soundIndex = useRef(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [error, setError] = useState(false);

  function playNextSound() {
    setError(false);
    const src = FARM_SOUNDS[soundIndex.current % FARM_SOUNDS.length];
    if (audioRef.current) {
      audioRef.current.pause();
    }
    const audio = new Audio(src);
    audioRef.current = audio;
    audio.onerror = () => setError(true);
    audio.play()
      .then(() => { soundIndex.current += 1; })
      .catch(() => setError(true));
  }

  return (
    <div className={className}>
      <button
        type="button"
        onClick={playNextSound}
        className="stink-float cursor-pointer hover:scale-110 transition-transform focus:outline-none"
        style={{ background: 'none', border: 'none', padding: 0 }}
        aria-label="Click for a farmyard sound"
      >
        <span className="text-6xl stink-green-cloud" aria-hidden="true">💨</span>
        <span className="block text-xs font-body text-gray-500 mt-1 text-center">Click me 🤭</span>
      </button>
      {error && (
        <p role="alert" className="text-xs font-body text-barn-red text-center max-w-40 mt-1">
          Sound couldn&apos;t play. Check that this tab isn&apos;t muted and try again.
        </p>
      )}
    </div>
  );
}
