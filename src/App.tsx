import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Wifi, 
  Battery, 
  Signal, 
  Search, 
  Settings as SettingsIcon,
  MessageSquare,
  Music,
  CloudSun,
  Camera,
  LayoutGrid,
  ChevronLeft,
  X
} from 'lucide-react';
import { cn } from './lib/utils';
import LuminaAI from './apps/LuminaAI';
import MusicPlayer from './apps/MusicPlayer';
import WeatherApp from './apps/WeatherApp';

// --- Types ---
type AppId = 'home' | 'lumina' | 'music' | 'weather' | 'settings';

interface AppConfig {
  id: AppId;
  name: string;
  icon: React.ReactNode;
  color: string;
  component: React.ReactNode;
}

// --- Status Bar ---
const StatusBar = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex justify-between items-center px-6 py-2 pb-0 text-[11px] font-medium text-white/90 z-50">
      <span>{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
      <div className="flex items-center gap-1.5 pt-0.5">
        <Signal size={12} />
        <Wifi size={12} />
        <div className="flex items-center gap-0.5">
          <span className="opacity-80">88%</span>
          <Battery size={12} className="rotate-270" />
        </div>
      </div>
    </div>
  );
};

// --- Main App ---
export default function App() {
  const [activeApp, setActiveApp] = useState<AppId>('home');
  const [isLocked, setIsLocked] = useState(false);

  const apps: AppConfig[] = [
    { 
      id: 'lumina', 
      name: 'Lumina', 
      icon: <MessageSquare className="text-white" size={24} />, 
      color: 'bg-indigo-500', 
      component: <LuminaAI /> 
    },
    { 
      id: 'music', 
      name: 'Music', 
      icon: <Music className="text-white" size={24} />, 
      color: 'bg-rose-500', 
      component: <MusicPlayer /> 
    },
    { 
      id: 'weather', 
      name: 'Weather', 
      icon: <CloudSun className="text-white" size={24} />, 
      color: 'bg-sky-500', 
      component: <WeatherApp /> 
    },
    { 
      id: 'settings', 
      name: 'Settings', 
      icon: <SettingsIcon className="text-white" size={24} />, 
      color: 'bg-gray-500', 
      component: <div className="p-8 text-white h-full flex flex-col items-center justify-center gap-4">
        <SettingsIcon size={48} className="opacity-20 animate-spin-slow" />
        <p className="text-sm font-medium opacity-60">System Settings</p>
        <button 
          onClick={() => setActiveApp('home')}
          className="mt-4 px-6 py-2 bg-white/10 rounded-full text-xs hover:bg-white/20 transition-all"
        >
          Back to Home
        </button>
      </div> 
    },
  ];

  const handleHomeClick = () => {
    setActiveApp('home');
  };

  return (
    <div className="min-h-screen bg-neutral-900 flex items-center justify-center p-4 font-sans selection:bg-indigo-500/30">
      {/* Phone Frame */}
      <div className="relative w-[360px] h-[780px] bg-black rounded-[50px] shadow-2xl border-[8px] border-neutral-800 overflow-hidden outline outline-2 outline-neutral-700/50">
        
        {/* Dynamic Island Area */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-full z-[60] flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-indigo-500/20 mr-1" />
        </div>

        {/* Wallpaper Background */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1614850523296-e811cf7eeea.jpeg?auto=format&fit=crop&q=80&w=1000" 
            className="w-full h-full object-cover"
            alt="Wallpaper"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/10 backdrop-blur-[2px]" />
        </div>

        {/* OS Content */}
        <div className="relative z-10 flex flex-col h-full overflow-hidden">
          <StatusBar />

          <main className="flex-1 relative mt-2">
            <AnimatePresence mode="wait">
              {activeApp === 'home' ? (
                <motion.div 
                  key="home"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.1 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full px-6 pt-4"
                >
                  {/* Weather Widget */}
                  <div className="bg-white/10 border border-white/20 backdrop-blur-md rounded-3xl p-5 mb-8 flex justify-between items-center group hover:bg-white/15 transition-colors cursor-pointer">
                    <div>
                      <p className="text-[10px] uppercase tracking-wider font-semibold text-white/60 mb-1">Tashkent</p>
                      <h2 className="text-3xl font-light text-white leading-none">24°</h2>
                      <p className="text-[11px] text-indigo-200/80 mt-1">H: 28° L: 19°</p>
                    </div>
                    <div className="text-right">
                       <CloudSun size={32} className="text-amber-300 drop-shadow-md" />
                       <p className="text-[11px] text-white/50 mt-1 font-medium">Mostly Sunny</p>
                    </div>
                  </div>

                  {/* App Grid */}
                  <div className="grid grid-cols-4 gap-y-6 gap-x-4">
                    {apps.map((app) => (
                      <button
                        key={app.id}
                        onClick={() => setActiveApp(app.id)}
                        className="flex flex-col items-center group"
                      >
                        <motion.div 
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.92 }}
                          className={cn(
                            "w-[60px] h-[60px] rounded-[18px] flex items-center justify-center shadow-lg transition-shadow group-hover:shadow-indigo-500/20",
                            app.color
                          )}
                        >
                          {app.icon}
                        </motion.div>
                        <span className="mt-2 text-[10px] font-medium text-white/90">{app.name}</span>
                      </button>
                    ))}
                    
                    {/* Dummy Icons */}
                    {['Photos', 'Camera', 'Mail', 'Notes'].map((name, i) => (
                       <div key={name} className="flex flex-col items-center opacity-70">
                          <div 
                            className={cn(
                              "w-[60px] h-[60px] rounded-[18px] flex items-center justify-center bg-white/10 border border-white/20 backdrop-blur-md",
                            )}
                          >
                            {i === 0 && <LayoutGrid className="text-white/60" size={24} />}
                            {i === 1 && <Camera className="text-white/60" size={24} />}
                            {i === 2 && <Signal className="text-white/60" size={24} />}
                            {i === 3 && <LayoutGrid className="text-white/60" size={24} />}
                          </div>
                          <span className="mt-2 text-[10px] font-medium text-white/60">{name}</span>
                       </div>
                    ))}
                  </div>

                  {/* Search Bar Placeholder */}
                  <div className="absolute bottom-12 left-6 right-6 h-9 bg-white/10 border border-white/20 backdrop-blur-md rounded-full flex items-center px-3 gap-2 text-white/40">
                    <Search size={14} />
                    <span className="text-xs">Search Aura OS</span>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="app-overlay"
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 20, scale: 1.05 }}
                  transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                  className="h-full bg-neutral-900 overflow-hidden"
                >
                  <div className="h-full relative pt-2">
                    {/* App Close Button (Floating) */}
                    <button 
                      onClick={handleHomeClick}
                      className="absolute top-2 right-4 z-50 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/60 transition-colors"
                    >
                      <X size={16} />
                    </button>
                    {apps.find(a => a.id === activeApp)?.component}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </main>

          {/* Bottom Navigation Indicator */}
          <div 
            className="h-6 pb-2 flex items-center justify-center cursor-pointer group"
            onClick={handleHomeClick}
          >
            <div className="w-32 h-1 bg-white/20 group-hover:bg-white/40 transition-colors rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
