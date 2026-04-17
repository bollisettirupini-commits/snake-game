import React, { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer, { TRACKS } from './components/MusicPlayer';
import { Terminal } from 'lucide-react';

export default function App() {
  const [score, setScore] = useState(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [activeTrackId, setActiveTrackId] = useState(TRACKS[0].id);

  return (
    <div className="h-screen bg-bg text-text-main font-body flex flex-col overflow-hidden screen-tear relative">
      <div className="static-noise" />
      <div className="scanline" />

      {/* Header */}
      <header className="h-[80px] px-10 flex items-center justify-between border-b-[4px] border-magenta shrink-0 bg-panel z-10 relative">
        <div className="font-display text-[24px] tracking-tighter uppercase text-cyan glitch-text flex items-center gap-4">
          <Terminal className="w-8 h-8 text-magenta" />
          SYS::SNAKE_PROTOCOL
        </div>
        
        <div className="font-display text-[18px] text-cyan hidden sm:flex items-center gap-6">
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-magenta mb-1 border-b border-magenta">MAX_BUFFER</span>
            <span>0xFF</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-cyan mb-1 border-b border-cyan">DATA_EXTRACTED</span>
            <span>{score.toString().padStart(4, '0')}</span>
          </div>
        </div>
        <div className="font-display text-[20px] text-cyan sm:hidden glitch-text">
          {score.toString().padStart(4, '0')}
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:grid lg:grid-cols-[320px_1fr] min-h-0 bg-bg z-10 relative">
        
        {/* Sidebar */}
        <aside className="bg-panel border-r-[2px] border-cyan p-[30px] flex flex-col overflow-y-auto w-full">
          <div className="text-[16px] uppercase tracking-[4px] text-cyan mb-6 border-b border-cyan pb-2 font-display">QUEUE</div>
          
          {TRACKS.map((t, idx) => (
            <div key={t.id} className={`py-[15px] border-b border-[#222] flex items-center gap-[15px] ${activeTrackId === t.id ? 'text-magenta' : 'text-text-main'}`}>
               <span className={`font-display text-[14px] ${activeTrackId === t.id ? 'glitch-text' : 'opacity-40'}`}>
                 0x{idx.toString(16).toUpperCase().padStart(2, '0')}
               </span>
               <div>
                 <div className="font-bold text-[18px] mb-1">{t.title}</div>
                 <div className="text-[14px] opacity-70">{t.artist}</div>
               </div>
            </div>
          ))}

          <div className="mt-auto pt-10">
            <div className="text-[16px] uppercase tracking-[4px] text-magenta mb-[20px] font-display">DIAGNOSTICS</div>
            <div className="font-body text-[18px] text-cyan">SEQ: {isMusicPlaying ? 'RUNNING' : 'HALTED'}</div>
            <div className="font-body text-[18px] text-text-dim mt-[5px]">PING: 4ms</div>
            
            <div className="mt-4 p-4 border border-magenta bg-black text-[14px] text-cyan font-body leading-relaxed hidden lg:block uppercase">
              <p>&gt; BOOTING SNAKE_PROTOCOL...</p>
              <p>&gt; AUDIO SUBSYSTEM ONLINE.</p>
              <p>&gt; AWAITING INPUT.</p>
              {isMusicPlaying && <p className="text-magenta mt-1 uppercase glitch-text">&gt; AUDITORY SYNC ENGAGED...</p>}
            </div>
          </div>
        </aside>

        {/* Game Area */}
        <main className="flex items-center justify-center bg-bg relative min-h-0 overflow-y-auto w-full flex-1">
          {/* Grids behind game */}
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `linear-gradient(var(--color-cyan) 1px, transparent 1px), linear-gradient(90deg, var(--color-cyan) 1px, transparent 1px)`, backgroundSize: '40px 40px' }}></div>

          <div className="hidden lg:block absolute top-[20px] left-[20px] bg-black px-[20px] py-[10px] border-[2px] border-cyan font-display text-[12px] text-cyan uppercase z-20 shadow-[4px_4px_0_var(--color-magenta)]">
             SEC: SECTOR_08
          </div>
          
          <div className="flex flex-col items-center gap-6 py-8 z-10 w-full px-4">
             <SnakeGame onScoreUpdate={setScore} isPlaying={isMusicPlaying} />
             <div className="flex items-center justify-center gap-3 text-cyan font-display text-[10px] lg:text-[12px] uppercase tracking-[2px] mt-4 bg-black border border-cyan py-2 px-4 shadow-[2px_2px_0_var(--color-magenta)] text-center">
                <span className="w-3 h-3 rounded-none bg-magenta animate-pulse inline-block shrink-0"></span>
                <span>W,A,S,D / ARROWS = OVERRIDE. SPACE = HALT.</span>
             </div>
          </div>
        </main>
      </div>

      {/* Footer / Controls */}
      <footer className="h-[100px] bg-panel border-t-[4px] border-cyan flex items-center px-6 lg:px-10 shrink-0 overflow-x-auto z-20 relative">
        <MusicPlayer onPlayStateChange={setIsMusicPlaying} onTrackChange={setActiveTrackId} />
      </footer>
    </div>
  );
}
