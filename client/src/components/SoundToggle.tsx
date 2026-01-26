import { useState, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

const STORAGE_KEY = 'wild-signal-sound-enabled';

export function useSoundEnabled() {
  const [soundEnabled, setSoundEnabled] = useState(() => {
    if (typeof window === 'undefined') return false;
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === 'true';
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, String(soundEnabled));
    window.dispatchEvent(new CustomEvent('soundToggle', { detail: { enabled: soundEnabled } }));
  }, [soundEnabled]);

  return { soundEnabled, setSoundEnabled };
}

export function SoundToggle() {
  const { soundEnabled, setSoundEnabled } = useSoundEnabled();
  const [isHovered, setIsHovered] = useState(false);

  const toggle = () => {
    setSoundEnabled(!soundEnabled);
  };

  return (
    <button
      onClick={toggle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="fixed bottom-5 right-5 z-[200] w-10 h-10 flex items-center justify-center rounded-full transition-all duration-300"
      style={{
        backgroundColor: isHovered ? 'rgba(78, 205, 196, 0.15)' : 'transparent',
        boxShadow: isHovered ? '0 0 20px rgba(78, 205, 196, 0.3)' : 'none',
      }}
      aria-label={soundEnabled ? 'Mute sound' : 'Unmute sound'}
      data-testid="button-sound-toggle"
    >
      {soundEnabled ? (
        <Volume2 
          className="w-5 h-5 transition-all duration-300"
          style={{ 
            color: isHovered ? '#4ECDC4' : 'rgba(232, 224, 213, 0.5)',
            filter: isHovered ? 'drop-shadow(0 0 6px rgba(78, 205, 196, 0.6))' : 'none'
          }}
        />
      ) : (
        <VolumeX 
          className="w-5 h-5 transition-all duration-300"
          style={{ 
            color: isHovered ? '#4ECDC4' : 'rgba(232, 224, 213, 0.3)',
            filter: isHovered ? 'drop-shadow(0 0 6px rgba(78, 205, 196, 0.6))' : 'none'
          }}
        />
      )}
    </button>
  );
}

export function getSoundEnabled(): boolean {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem(STORAGE_KEY) === 'true';
}
