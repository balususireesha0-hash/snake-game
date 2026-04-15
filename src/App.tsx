import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Terminal, Cpu, Zap, Activity } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative bg-black overflow-hidden">
      {/* Background Grid & Scanlines */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,243,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,243,255,0.1)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      </div>
      <div className="scanline"></div>

      {/* Decorative Side Elements */}
      <div className="hidden lg:flex absolute left-8 top-1/2 -translate-y-1/2 flex-col gap-12 text-neon-cyan/30">
        <div className="flex flex-col items-center gap-2">
          <Terminal size={24} />
          <div className="h-32 w-[1px] bg-neon-cyan/20"></div>
          <span className="vertical-text text-[10px] tracking-[0.5em]">SYSTEM_LOG</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Cpu size={24} />
          <div className="h-32 w-[1px] bg-neon-cyan/20"></div>
          <span className="vertical-text text-[10px] tracking-[0.5em]">CORE_PROCESS</span>
        </div>
      </div>

      <div className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 flex-col gap-12 text-neon-magenta/30">
        <div className="flex flex-col items-center gap-2">
          <Zap size={24} />
          <div className="h-32 w-[1px] bg-neon-magenta/20"></div>
          <span className="vertical-text text-[10px] tracking-[0.5em]">POWER_GRID</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Activity size={24} />
          <div className="h-32 w-[1px] bg-neon-magenta/20"></div>
          <span className="vertical-text text-[10px] tracking-[0.5em]">BIO_SYNC</span>
        </div>
      </div>

      {/* Header */}
      <motion.header 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="mb-8 text-center z-10"
      >
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter glitch-text mb-2" data-text="NEON_SNAKE">
          NEON_SNAKE
        </h1>
        <div className="flex items-center justify-center gap-4 text-[10px] tracking-[0.3em] text-neon-magenta">
          <span>VER_2.0.48</span>
          <span className="w-1 h-1 bg-neon-magenta rounded-full animate-ping"></span>
          <span>ENCRYPTED_LINK_ESTABLISHED</span>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-[1fr_450px_1fr] gap-8 items-center z-10">
        
        {/* Left Panel - Info */}
        <motion.div 
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="hidden lg:flex flex-col gap-6"
        >
          <div className="p-4 neon-border bg-black/40 backdrop-blur-sm">
            <h4 className="text-xs font-bold mb-2 text-neon-cyan uppercase tracking-widest">System Status</h4>
            <div className="space-y-2">
              <div className="flex justify-between text-[10px]">
                <span className="opacity-50">CPU_LOAD</span>
                <span className="text-neon-lime">42%</span>
              </div>
              <div className="w-full h-1 bg-white/5">
                <div className="h-full w-[42%] bg-neon-lime"></div>
              </div>
              <div className="flex justify-between text-[10px]">
                <span className="opacity-50">MEM_USAGE</span>
                <span className="text-neon-magenta">1.2GB</span>
              </div>
              <div className="w-full h-1 bg-white/5">
                <div className="h-full w-[68%] bg-neon-magenta"></div>
              </div>
            </div>
          </div>

          <div className="p-4 neon-border-magenta bg-black/40 backdrop-blur-sm">
            <h4 className="text-xs font-bold mb-2 text-neon-magenta uppercase tracking-widest">Protocol</h4>
            <p className="text-[10px] leading-relaxed opacity-60">
              CONSUME_DATA_PACKETS_TO_GROW. AVOID_SELF_COLLISION. MAINTAIN_SYNC_WITH_AUDIO_PULSE.
            </p>
          </div>
        </motion.div>

        {/* Center - Game */}
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", damping: 15 }}
          className="flex justify-center"
        >
          <SnakeGame />
        </motion.div>

        {/* Right Panel - Music */}
        <motion.div 
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col gap-6 items-center lg:items-start"
        >
          <MusicPlayer />
          
          <div className="hidden lg:block w-full p-4 neon-border bg-black/40 backdrop-blur-sm">
            <h4 className="text-xs font-bold mb-3 text-neon-cyan uppercase tracking-widest">Active Nodes</h4>
            <div className="flex flex-wrap gap-2">
              {['NODE_A', 'NODE_B', 'SYNC_X', 'LINK_01'].map(node => (
                <span key={node} className="px-2 py-1 text-[8px] border border-neon-cyan/30 text-neon-cyan/60">
                  {node}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="mt-12 text-[10px] text-neon-cyan/20 uppercase tracking-[0.5em] z-10">
        © 2024 NEON_CORP // ALL_RIGHTS_RESERVED
      </footer>

      {/* Global Screen Effects */}
      <div className="fixed inset-0 pointer-events-none z-[100] crt-screen opacity-30"></div>
      
      <style>{`
        .vertical-text {
          writing-mode: vertical-rl;
          text-orientation: mixed;
        }
      `}</style>
    </div>
  );
}
