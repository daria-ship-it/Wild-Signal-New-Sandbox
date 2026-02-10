import { useState, useEffect, useRef, useCallback } from "react";
import { Play, Pause, Square, Volume2 } from "lucide-react";

interface ListenPlayerProps {
  content: string;
  title: string;
}

function stripHtml(html: string): string {
  const div = document.createElement("div");
  div.innerHTML = html;
  return div.textContent || div.innerText || "";
}

export function ListenPlayer({ content, title }: ListenPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [supported, setSupported] = useState(true);
  const [voicesReady, setVoicesReady] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef(0);
  const estimatedDurationRef = useRef(0);
  const pausedElapsedRef = useRef(0);

  useEffect(() => {
    if (!("speechSynthesis" in window)) {
      setSupported(false);
      return;
    }

    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) setVoicesReady(true);
    };

    loadVoices();
    window.speechSynthesis.addEventListener("voiceschanged", loadVoices);

    return () => {
      window.speechSynthesis?.cancel();
      window.speechSynthesis.removeEventListener("voiceschanged", loadVoices);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  useEffect(() => {
    window.speechSynthesis?.cancel();
    setIsPlaying(false);
    setIsPaused(false);
    setProgress(0);
    pausedElapsedRef.current = 0;
    if (intervalRef.current) clearInterval(intervalRef.current);
  }, [content]);

  const getPreferredVoice = useCallback(() => {
    const voices = window.speechSynthesis.getVoices();
    return (
      voices.find((v) => v.lang.startsWith("en") && v.name.toLowerCase().includes("natural")) ||
      voices.find((v) => v.lang.startsWith("en-US")) ||
      voices.find((v) => v.lang.startsWith("en")) ||
      null
    );
  }, []);

  const startProgressTracking = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    startTimeRef.current = Date.now();

    intervalRef.current = setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current + pausedElapsedRef.current;
      const pct = Math.min((elapsed / estimatedDurationRef.current) * 100, 99);
      setProgress(pct);
    }, 200);
  }, []);

  const handlePlay = useCallback(() => {
    if (!supported) return;

    if (isPaused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
      setIsPlaying(true);
      startProgressTracking();
      return;
    }

    window.speechSynthesis.cancel();
    pausedElapsedRef.current = 0;

    const plainText = stripHtml(content);
    const wordCount = plainText.split(/\s+/).filter(Boolean).length;
    const wordsPerMinute = 160;
    estimatedDurationRef.current = (wordCount / wordsPerMinute) * 60 * 1000;

    const utterance = new SpeechSynthesisUtterance(plainText);
    utterance.rate = 1;
    utterance.pitch = 1;

    const voice = getPreferredVoice();
    if (voice) utterance.voice = voice;

    utterance.onend = () => {
      setIsPlaying(false);
      setIsPaused(false);
      setProgress(100);
      pausedElapsedRef.current = 0;
      if (intervalRef.current) clearInterval(intervalRef.current);
      setTimeout(() => setProgress(0), 2000);
    };

    utterance.onerror = () => {
      setIsPlaying(false);
      setIsPaused(false);
      setProgress(0);
      pausedElapsedRef.current = 0;
      if (intervalRef.current) clearInterval(intervalRef.current);
    };

    window.speechSynthesis.speak(utterance);
    setIsPlaying(true);
    setIsPaused(false);
    startProgressTracking();
  }, [content, isPaused, supported, startProgressTracking, getPreferredVoice]);

  const handlePause = useCallback(() => {
    window.speechSynthesis.pause();
    setIsPaused(true);
    setIsPlaying(false);
    pausedElapsedRef.current += Date.now() - startTimeRef.current;
    if (intervalRef.current) clearInterval(intervalRef.current);
  }, []);

  const handleStop = useCallback(() => {
    window.speechSynthesis.cancel();
    setIsPlaying(false);
    setIsPaused(false);
    setProgress(0);
    pausedElapsedRef.current = 0;
    if (intervalRef.current) clearInterval(intervalRef.current);
  }, []);

  if (!supported) return null;

  return (
    <div
      className="flex items-center gap-4 py-3 px-4 border border-foreground/15 rounded-sm bg-foreground/5"
      data-testid="listen-player"
    >
      <Volume2 className="w-4 h-4 text-primary shrink-0" />

      <span className="text-xs uppercase tracking-wider text-foreground/50 shrink-0">
        Listen to "{title}"
      </span>

      <div className="flex-1 h-[2px] bg-foreground/10 relative rounded-full overflow-hidden">
        <div
          className="absolute inset-y-0 left-0 bg-primary/60 transition-all duration-200"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex items-center gap-1 shrink-0">
        {isPlaying ? (
          <button
            onClick={handlePause}
            className="w-8 h-8 flex items-center justify-center text-foreground/60 hover-elevate active-elevate-2 rounded-sm"
            aria-label="Pause"
            data-testid="button-pause"
          >
            <Pause className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={handlePlay}
            className="w-8 h-8 flex items-center justify-center text-foreground/60 hover-elevate active-elevate-2 rounded-sm"
            aria-label="Play"
            data-testid="button-play"
          >
            <Play className="w-4 h-4" />
          </button>
        )}
        {(isPlaying || isPaused) && (
          <button
            onClick={handleStop}
            className="w-8 h-8 flex items-center justify-center text-foreground/60 hover-elevate active-elevate-2 rounded-sm"
            aria-label="Stop"
            data-testid="button-stop"
          >
            <Square className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
