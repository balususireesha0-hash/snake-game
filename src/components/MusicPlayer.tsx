import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';

interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
}

const TRACKS: Track[] = [
  {
    id: 1,
    title: "NEON_DREAMS_V1",
    artist: "GEN_AI_01",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    id: 2,
    title: "CYBER_PULSE_X",
    artist: "GEN_AI_02",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    id: 3,
    title: "GLITCH_SYNC_03",
    artist: "GEN_AI_03",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  }
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const skipBack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (audioRef.current && isPlaying) {
      audioRef.current.play();
    }
  }, [currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  return (
    <div className="w-full max-w-md p-6 neon-border bg-black/40 backdrop-blur-md relative overflow-hidden crt-screen">
      <div className="scanline"></div>
      
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 neon-border flex items-center justify-center bg-neon-cyan/10 animate-pulse">
          <Music className="text-neon-cyan w-8 h-8" />
        </div>
        <div className="flex-1 overflow-hidden">
          <h3 className="text-lg font-bold text-neon-cyan truncate glitch-text" data-text={currentTrack.title}>
            {currentTrack.title}
          </h3>
          <p className="text-xs text-neon-cyan/60 uppercase tracking-widest">
            {currentTrack.artist}
          </p>
        </div>
      </div>

      <div className="mb-6">
        <div className="h-1 w-full bg-neon-cyan/20 relative overflow-hidden">
          <div 
            className="h-full bg-neon-cyan shadow-[0_0_10px_#00f3ff]" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <div className="flex justify-between mt-1 text-[10px] text-neon-cyan/40">
          <span>00:00</span>
          <span>SYSTEM_SYNC</span>
        </div>
      </div>

      <div className="flex items-center justify-center gap-8">
        <button 
          onClick={skipBack}
          className="text-neon-cyan hover:text-white transition-colors p-2"
        >
          <SkipBack size={24} />
        </button>
        
        <button 
          onClick={togglePlay}
          className="w-14 h-14 rounded-full neon-border flex items-center justify-center text-neon-cyan hover:bg-neon-cyan hover:text-black transition-all group"
        >
          {isPlaying ? <Pause size={28} /> : <Play size={28} className="ml-1" />}
        </button>

        <button 
          onClick={skipForward}
          className="text-neon-cyan hover:text-white transition-colors p-2"
        >
          <SkipForward size={24} />
        </button>
      </div>

      <audio 
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={skipForward}
      />

      <div className="mt-6 pt-4 border-t border-neon-cyan/10 flex items-center gap-2">
        <Volume2 size={14} className="text-neon-cyan/40" />
        <div className="h-1 flex-1 bg-neon-cyan/10">
          <div className="h-full w-2/3 bg-neon-cyan/40"></div>
        </div>
        <span className="text-[10px] text-neon-cyan/40">66%</span>
      </div>
    </div>
  );
};
