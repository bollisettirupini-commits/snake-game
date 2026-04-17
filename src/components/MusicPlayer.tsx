import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Music } from 'lucide-react';

export const TRACKS = [
  {
    id: 1,
    title: "Neon Drive",
    artist: "SynthAI",
    url: "https://actions.google.com/sounds/v1/science_fiction/spaceship_engine.ogg",
  },
  {
    id: 2,
    title: "Cyber City Shadows",
    artist: "NeuralBeats",
    url: "https://actions.google.com/sounds/v1/science_fiction/telemetry_fast.ogg",
  },
  {
    id: 3,
    title: "Quantum Grid",
    artist: "AI Overlord",
    url: "https://actions.google.com/sounds/v1/science_fiction/pulsing_energy.ogg",
  }
];

interface MusicPlayerProps {
  onPlayStateChange?: (isPlaying: boolean) => void;
  onTrackChange?: (trackId: number) => void;
}

export default function MusicPlayer({ onPlayStateChange, onTrackChange }: MusicPlayerProps) {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const track = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch((e) => {
          console.error("Audio play failed:", e);
          setIsPlaying(false);
        });
      } else {
        audioRef.current.pause();
      }
    }
    if (onPlayStateChange) onPlayStateChange(isPlaying);
  }, [isPlaying, currentTrackIndex, onPlayStateChange]);

  useEffect(() => {
    if (onTrackChange) {
      onTrackChange(TRACKS[currentTrackIndex].id);
    }
  }, [currentTrackIndex, onTrackChange]);

  const handlePlayPause = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    // We could add progress bar state here, but for a simple demo it might not be strictly necessary 
    // or we can add it later if needed.
  };

  const handleEnded = () => {
    handleNext();
  };

  return (
    <div className="flex w-full items-center justify-between gap-6 lg:gap-10">
      <audio
        ref={audioRef}
        src={track.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        loop={false}
      />

      <div className="flex items-center gap-[15px] min-w-[150px] lg:min-w-[200px]">
        <div className="w-[50px] h-[50px] bg-cyan shrink-0 flex items-center justify-center border-2 border-magenta shadow-[4px_4px_0_var(--color-magenta)]">
          <Music className={`w-8 h-8 text-black ${isPlaying ? 'animate-bounce' : ''}`} />
        </div>
        <div className="min-w-0">
          <div className="font-display text-[10px] lg:text-[12px] text-cyan truncate glitch-text">{track.title}</div>
          <div className="text-[14px] font-body text-magenta truncate uppercase">{track.artist}</div>
        </div>
      </div>

      <div className="flex flex-col items-center flex-1 max-w-[400px]">
        <div className="flex items-center gap-6 lg:gap-[30px] mb-3">
          <button
            onClick={handlePrev}
            className="text-cyan hover:text-magenta transition-colors"
          >
            <SkipBack className="w-6 h-6 lg:w-8 lg:h-8 fill-current" />
          </button>
          <button
            onClick={handlePlayPause}
            className="w-[50px] h-[50px] lg:w-[60px] lg:h-[60px] bg-transparent border-2 border-cyan text-cyan flex items-center justify-center hover:bg-magenta hover:text-black hover:border-magenta transition-colors shadow-[4px_4px_0_var(--color-cyan)]"
          >
            {isPlaying ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current ml-1" />}
          </button>
          <button
            onClick={handleNext}
            className="text-cyan hover:text-magenta transition-colors"
          >
            <SkipForward className="w-6 h-6 lg:w-8 lg:h-8 fill-current" />
          </button>
        </div>

        <div className="w-full flex items-center gap-3 hidden sm:flex">
          <span className="text-[14px] text-cyan font-body">00:00</span>
          <div className="flex-1 h-3 border border-magenta bg-black relative p-[2px]">
             <div className="h-full w-[65%] bg-cyan"></div>
          </div>
          <span className="text-[14px] text-cyan font-body">04:12</span>
        </div>
      </div>

      <div className="flex items-center gap-3 text-cyan min-w-[120px] lg:min-w-[150px] justify-end">
        <button onClick={() => setIsMuted(!isMuted)} className="hover:text-magenta transition-colors">
          {isMuted || volume === 0 ? <VolumeX className="w-6 h-6 text-magenta" /> : <Volume2 className="w-6 h-6 text-cyan" />}
        </button>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={isMuted ? 0 : volume}
          onChange={(e) => setVolume(parseFloat(e.target.value))}
          className="w-full lg:w-24 h-3 bg-black border border-cyan appearance-none cursor-pointer accent-magenta hover:accent-cyan transition-colors"
        />
      </div>
    </div>
  );
}
