import React from 'react';
import { motion } from 'motion/react';
import { Cloud, CloudSun, CloudRain, Wind, Droplets, Sun, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';

export default function WeatherApp() {
  const forecast = [
    { day: 'Mon', temp: 24, icon: <Sun size={20} className="text-amber-400" /> },
    { day: 'Tue', temp: 22, icon: <CloudSun size={20} className="text-white/60" /> },
    { day: 'Wed', temp: 19, icon: <CloudRain size={20} className="text-sky-400" /> },
    { day: 'Thu', temp: 21, icon: <Cloud size={20} className="text-white/40" /> },
    { day: 'Fri', temp: 25, icon: <Sun size={20} className="text-amber-400" /> },
  ];

  return (
    <div className="h-full bg-gradient-to-b from-sky-400 to-indigo-600 text-white overflow-y-auto scrollbar-hide pb-12">
      {/* Header Info */}
      <div className="pt-12 px-6 flex flex-col items-center text-center">
        <h1 className="text-3xl font-light tracking-tight">Tashkent</h1>
        <div className="mt-4 flex flex-col items-center">
            <CloudSun size={120} className="text-white drop-shadow-2xl" />
            <span className="text-7xl font-thin tracking-tighter mt-4 ml-4">24°</span>
            <p className="text-lg font-medium opacity-80 mt-1">Mostly Sunny</p>
            <div className="flex gap-3 mt-1 text-sm font-semibold opacity-60">
                <span>H: 28°</span>
                <span>L: 19°</span>
            </div>
        </div>
      </div>

      {/* Hourly Forecast */}
      <div className="mt-12 px-6">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-[32px] p-6">
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-white/10">
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">Hourly Forecast</span>
                <ChevronRight size={14} className="opacity-40" />
            </div>
            <div className="flex justify-between overflow-x-auto gap-6 scrollbar-hide">
                {[12, 1, 2, 3, 4, 5].map((hour, i) => (
                    <div key={hour} className="flex flex-col items-center min-w-[40px]">
                        <span className="text-[11px] font-bold mb-3">{hour}PM</span>
                        {i === 0 ? <Sun size={20} className="text-amber-300" /> : <CloudSun size={20} className="text-white/60" />}
                        <span className="text-sm font-bold mt-3">{24 - i}°</span>
                    </div>
                ))}
            </div>
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-2 gap-4 px-6 mt-4">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-[32px] p-5">
            <div className="flex items-center gap-2 opacity-60 mb-2">
                <Wind size={14} />
                <span className="text-[9px] font-bold uppercase tracking-widest">Wind</span>
            </div>
            <p className="text-xl font-light">12 km/h</p>
            <p className="text-[10px] mt-2 opacity-40 font-medium">Coming from North</p>
        </div>
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-[32px] p-5">
            <div className="flex items-center gap-2 opacity-60 mb-2">
                <Droplets size={14} />
                <span className="text-[9px] font-bold uppercase tracking-widest">Humidity</span>
            </div>
            <p className="text-xl font-light">42%</p>
            <p className="text-[10px] mt-2 opacity-40 font-medium">The dew point is 15°</p>
        </div>
      </div>

      {/* 5-Day Forecast */}
      <div className="px-6 mt-4">
         <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-[32px] p-6">
            <span className="text-[10px] font-bold uppercase tracking-widest opacity-60 mb-4 block">5-Day Forecast</span>
            <div className="space-y-4">
                {forecast.map((day) => (
                    <div key={day.day} className="flex items-center justify-between">
                        <span className="text-sm font-bold w-12">{day.day}</span>
                        {day.icon}
                        <div className="flex items-center gap-4 w-28">
                            <span className="text-[11px] font-bold opacity-40">18°</span>
                            <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-amber-200 to-amber-400 w-3/4 translate-x-2" />
                            </div>
                            <span className="text-[11px] font-bold">{day.temp}°</span>
                        </div>
                    </div>
                ))}
            </div>
         </div>
      </div>
    </div>
  );
}
