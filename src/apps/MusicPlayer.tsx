import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Play, SkipBack, SkipForward, Repeat, Shuffle, History, Heart } from 'lucide-react';
import { cn } from '../lib/utils';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(35);

  return (
    <div className="flex flex-col h-full bg-[#0d0d0f] text-white">
      {/* Album Art Section */}
      <div className="flex-1 flex flex-col items-center justify-center px-8">
        <motion.div 
            animate={{ 
                scale: isPlaying ? 1 : 0.9,
                rotate: isPlaying ? 0 : -2
            }}
            transition={{ type: 'spring', damping: 20 }}
            className="w-full aspect-square max-w-[280px] rounded-[40px] overflow-hidden shadow-2xl shadow-indigo-500/20 relative"
        >
            <img 
                src="https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=600" 
                className="w-full h-full object-cover"
                alt="Album Art"
                referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </motion.div>

        <div className="mt-10 w-full text-center">
            <h2 className="text-xl font-bold tracking-tight">Ethereal Drift</h2>
            <p className="text-white/40 text-sm mt-1 font-medium italic">Solaris Collective • Afterglow</p>
        </div>
      </div>

      {/* Controls Section */}
      <div className="p-8 pb-12">
        {/* Progress Bar */}
        <div className="mb-6">
            <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                <div 
                    className="h-full bg-gradient-to-r from-rose-500 to-indigo-500" 
                    style={{ width: `${progress}%` }}
                />
            </div>
            <div className="flex justify-between mt-2 text-[10px] font-bold text-white/30 tracking-widest uppercase">
                <span>1:24</span>
                <span>3:42</span>
            </div>
        </div>

        {/* Playback Controls */}
        <div className="flex items-center justify-between mb-8">
            <button className="text-white/40 hover:text-white transition-colors">
                <Shuffle size={18} />
            </button>
            <div className="flex items-center gap-8">
                <button className="text-white/80 hover:text-white transition-all active:scale-90">
                    <SkipBack size={28} fill="currentColor" />
                </button>
                <button 
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-black shadow-xl shadow-white/10 transition-all hover:scale-105 active:scale-95"
                >
                    {isPlaying ? <div className="flex gap-1"><div className="w-1.5 h-6 bg-black rounded-full"/><div className="w-1.5 h-6 bg-black rounded-full"/></div> : <Play size={28} fill="currentColor" className="ml-1" />}
                </button>
                <button className="text-white/80 hover:text-white transition-all active:scale-90">
                    <SkipForward size={28} fill="currentColor" />
                </button>
            </div>
            <button className="text-white/40 hover:text-white transition-colors">
                <Repeat size={18} />
            </button>
        </div>

        {/* Footer Actions */}
        <div className="flex justify-between items-center px-4">
             <button className="text-rose-500 group">
                <Heart size={20} className="group-hover:fill-rose-500 transition-all" />
             </button>
             <button className="text-white/40 hover:text-white transition-colors">
                <History size={20} />
             </button>
        </div>
      </div>
    </div>
  );
}
