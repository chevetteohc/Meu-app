/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Timer, Volume2, Wind, Bomb, Trash2, Clock, VolumeX } from 'lucide-react';

// Sound definitions with direct URLs (publicly available)
const FART_SOUNDS = [
  { id: 'ripper', name: 'Trovão Azul', category: 'Explosivo', url: 'https://www.soundjay.com/human/fart-01.mp3', color: 'bg-[#31d17d]', icon: '⚡' },
  { id: 'squeaker', name: 'Nuclear', category: 'Letal', url: 'https://www.soundjay.com/human/fart-02.mp3', color: 'bg-[#ff6347]', icon: '🔥' },
  { id: 'wet', name: 'O Pato', category: 'Molhado', url: 'https://www.myinstants.com/media/sounds/audio2_1.mp3', color: 'bg-[#4da6ff]', icon: '🦆' },
  { id: 'trumpet', name: 'Trompete', category: 'Musical', url: 'https://www.myinstants.com/media/sounds/o-peido-mais-longo-e-fedido-do-mundo.mp3', color: 'bg-[#ffdf33]', icon: '🎺' },
  { id: 'long', name: 'Bolhas', category: 'Eterno', url: 'https://www.soundjay.com/human/fart-05.mp3', color: 'bg-[#bd83ff]', icon: '🫧' },
  { id: 'machine', name: 'Fórmula 1', category: 'Veloz', url: 'https://www.soundjay.com/human/fart-08.mp3', color: 'bg-[#ff8e3c]', icon: '🏎️' },
  { id: 'silent', name: 'Silencioso', category: 'Ninja', url: 'https://www.myinstants.com/media/sounds/wet-fart-squish-soundbible.mp3', color: 'bg-[#50fa7b]', icon: '🥷' },
  { id: 'burp-ish', name: 'Sussurro', category: 'Grave', url: 'https://www.soundjay.com/human/fart-07.mp3', color: 'bg-[#ff4da6]', icon: '🎻' },
];

type Particle = {
  id: number;
  x: number;
  y: number;
  color: string;
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'board' | 'timer'>('board');
  const [timerSeconds, setTimerSeconds] = useState(5);
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [selectedFartForTimer, setSelectedFartForTimer] = useState(FART_SOUNDS[0].id);
  const audioRefs = useRef<{ [key: string]: HTMLAudioElement }>({});

  useEffect(() => {
    // Preload audio
    FART_SOUNDS.forEach(fart => {
      audioRefs.current[fart.id] = new Audio(fart.url);
    });
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timeLeft !== null && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => (prev !== null ? prev - 1 : null));
      }, 1000);
    } else if (timeLeft === 0) {
      playFart(selectedFartForTimer);
      setTimeLeft(null);
    }
    return () => clearInterval(interval);
  }, [timeLeft, selectedFartForTimer]);

  const playFart = (id: string) => {
    const audio = audioRefs.current[id];
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch(e => console.error("Audio play blocked", e));
      createParticles();
    }
  };

  const createParticles = () => {
    const newParticles: Particle[] = Array.from({ length: 15 }).map(() => ({
      id: Math.random(),
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      color: ['#4ade80', '#fbbf24', '#ff6347', '#4da6ff', '#bd83ff'][Math.floor(Math.random() * 5)]
    }));
    setParticles(prev => [...prev, ...newParticles].slice(-50));
    setTimeout(() => {
      setParticles(prev => prev.filter(p => !newParticles.includes(p)));
    }, 2000);
  };

  const startTimer = () => {
    setTimeLeft(timerSeconds);
  };

  const cancelTimer = () => {
    setTimeLeft(null);
  };

  return (
    <div className="min-h-screen bg-[#1a0b3d] console-border sm:p-8 p-4 flex flex-col font-display overflow-x-hidden relative">
      {/* Particles Layer */}
      <AnimatePresence>
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, scale: 0, y: 100 }}
            animate={{ opacity: 0.6, scale: 1.5, y: -200, rotate: 360 }}
            exit={{ opacity: 0, scale: 2 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="absolute rounded-full pointer-events-none z-0"
            style={{ 
              backgroundColor: p.color, 
              width: Math.random() * 40 + 20, 
              height: Math.random() * 40 + 20,
              left: p.x,
              top: p.y,
              filter: 'blur(10px)'
            }}
          />
        ))}
      </AnimatePresence>

      <div className="max-w-4xl mx-auto w-full relative z-10 flex flex-col h-full">
        <header className="flex flex-col sm:flex-row justify-between items-end mb-10 gap-4">
          <div className="relative">
            <motion.h1 
              initial={{ y: -50 }}
              animate={{ 
                y: 0,
                rotate: [0, -1, 1, -1, 1, 0],
              }}
              transition={{
                rotate: { repeat: Infinity, duration: 2, ease: "easeInOut" }
              }}
              className="text-6xl sm:text-7xl font-black italic tracking-tighter text-[#ffdf33] drop-shadow-[6px_6px_0px_#cc1155] uppercase"
            >
              PEIDO-MATIC
            </motion.h1>
            <span className="absolute -right-8 sm:-right-16 -top-4 bg-green-500 text-black font-bold px-3 py-1 rotate-12 rounded-lg border-2 border-black text-sm shadow-[2px_2px_0px_#000]">
              V3.0 TURBO
            </span>
          </div>
          <div className="text-right hidden sm:block">
            <p className="text-[#6b4da1] text-xs font-mono uppercase tracking-widest mb-1">Console de Emissões Gasosas</p>
            <div className="flex gap-2 justify-end">
              <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse border border-black/20"></div>
              <div className="w-3 h-3 rounded-full bg-[#3d247d] border border-black/20"></div>
              <div className="w-3 h-3 rounded-full bg-[#3d247d] border border-black/20"></div>
            </div>
          </div>
        </header>

        {/* Tab Navigation */}
        <div className="flex bg-[#25154d] rounded-[2rem] p-2 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mb-8">
          <button
            onClick={() => setActiveTab('board')}
            className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-[1.5rem] transition-all font-black uppercase tracking-tight ${
              activeTab === 'board' ? 'bg-[#ffdf33] text-black shadow-inner shadow-black/20' : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            <Play size={20} fill={activeTab === 'board' ? 'black' : 'none'} /> TECLADO
          </button>
          <button
            onClick={() => setActiveTab('timer')}
            className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-[1.5rem] transition-all font-black uppercase tracking-tight ${
              activeTab === 'timer' ? 'bg-[#ff6347] text-black shadow-inner shadow-black/20' : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            <Timer size={20} fill={activeTab === 'timer' ? 'black' : 'none'} /> PEGADINHA
          </button>
        </div>

        {/* Content Area */}
        <main className="flex-1">
          {activeTab === 'board' ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {FART_SOUNDS.map((fart) => (
                <motion.button
                  key={fart.id}
                  whileHover={{ scale: 1.05, y: -4 }}
                  whileTap={{ scale: 0.95, y: 0 }}
                  onClick={() => playFart(fart.id)}
                  className={`relative overflow-hidden h-44 rounded-[2rem] border-4 border-black shadow-[8px_8px_0px_0px_#000] flex flex-col items-center justify-center gap-1 p-4 cartoon-button ${fart.color}`}
                >
                  <span className="text-6xl mb-1">{fart.icon}</span>
                  <span className="text-black font-black uppercase text-xl text-center leading-none tracking-tighter">{fart.name}</span>
                  <p className="text-black/60 text-[10px] font-bold uppercase tracking-tight">{fart.category}</p>
                </motion.button>
              ))}
            </div>
          ) : (
            <div className="bg-[#25154d] rounded-[3rem] border-4 border-black shadow-[inset_0px_4px_20px_rgba(0,0,0,0.5)] p-8 sm:p-12 flex flex-col md:flex-row items-center gap-12">
              <div className="flex-1 w-full space-y-8">
                <div className="flex flex-col items-start">
                  <span className="text-green-400 font-mono text-xs uppercase tracking-tighter mb-2 italic">Aguardando Lançamento...</span>
                  <div className="flex items-center gap-4 w-full">
                    <div className="bg-black px-8 py-5 rounded-3xl border-2 border-[#ffdf33] flex-1 text-center shadow-[inset_0px_0px_10px_#ffdf33]">
                      <span className="text-[#ffdf33] text-6xl font-mono leading-none tracking-tighter drop-shadow-[0_0_10px_rgba(255,223,51,0.5)]">
                        {timeLeft !== null ? `00:${timeLeft.toString().padStart(2, '0')}` : `00:${timerSeconds.toString().padStart(2, '0')}`}
                      </span>
                    </div>
                    {timeLeft === null && (
                      <div className="flex flex-col gap-3">
                        <button 
                          onClick={() => setTimerSeconds(prev => Math.min(prev + 5, 60))}
                          className="bg-white border-4 border-black px-4 py-2 rounded-xl text-xs font-black text-black uppercase hover:bg-gray-200 shadow-[4px_4px_0px_#000] cartoon-button"
                        >
                          +5s
                        </button>
                        <button 
                          onClick={() => setTimerSeconds(prev => Math.max(prev - 5, 5))}
                          className="bg-white border-4 border-black px-4 py-2 rounded-xl text-xs font-black text-black uppercase hover:bg-gray-200 shadow-[4px_4px_0px_#000] cartoon-button"
                        >
                          -5s
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {timeLeft === null && (
                  <div className="space-y-3">
                    <span className="block text-white/40 text-[10px] uppercase font-black tracking-widest ml-1">EFEITO SONORO</span>
                    <select 
                      value={selectedFartForTimer}
                      onChange={(e) => setSelectedFartForTimer(e.target.value)}
                      className="w-full p-4 rounded-2xl border-4 border-black bg-black text-[#ffdf33] font-mono text-lg focus:outline-none shadow-[4px_4px_0px_#000]"
                    >
                      {FART_SOUNDS.map(f => (
                        <option key={f.id} value={f.id} className="bg-[#25154d] text-white">
                          {f.icon} {f.name.toUpperCase()}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div className="h-full flex items-center sm:px-12 sm:border-l-4 sm:border-black/30">
                <div className="flex flex-col items-center">
                  {timeLeft === null ? (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.9, y: 8 }}
                      onClick={startTimer}
                      className="w-32 h-32 rounded-full bg-red-600 border-4 border-black shadow-[0px_8px_0px_#990000] flex items-center justify-center cursor-pointer group"
                    >
                      <span className="text-white font-black text-xl uppercase italic tracking-tighter group-active:translate-y-1">ARMAR</span>
                    </motion.button>
                  ) : (
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={cancelTimer}
                      className="w-32 h-32 rounded-full bg-slate-700 border-4 border-black shadow-[0px_8px_0px_#334155] flex items-center justify-center cursor-pointer"
                    >
                      <span className="text-white font-black text-xs uppercase italic tracking-tighter">PARAR</span>
                    </motion.button>
                  )}
                  <p className={`mt-4 font-black text-sm uppercase italic tracking-widest ${timeLeft !== null ? 'text-red-500 animate-pulse' : 'text-red-500/40'}`}>
                    {timeLeft !== null ? 'MODO PRANK ATIVO' : 'PRANK PRONTO'}
                  </p>
                </div>
              </div>
            </div>
          )}
        </main>

        <footer className="mt-12 mb-4 flex flex-col sm:flex-row items-center justify-between gap-6 px-4">
          <div className="flex items-center gap-3">
             <div className="w-3 h-3 rounded-full bg-green-500"></div>
             <span className="text-[#6b4da1] text-[10px] font-mono uppercase tracking-widest">Sistemas Operacionais</span>
          </div>
          
          <div className="flex items-center gap-8">
            <div className="text-right">
              <span className="block text-white/40 text-[8px] uppercase font-bold tracking-widest mb-1 text-center">Volume Mestre</span>
              <div className="w-32 h-4 bg-black rounded-full border-2 border-[#3d247d] flex p-0.5 overflow-hidden">
                <div className="w-3/4 h-full bg-gradient-to-r from-green-500 to-yellow-400 rounded-full"></div>
              </div>
            </div>
            <div className="text-white/20 font-mono text-[10px] uppercase border-l-2 border-white/10 pl-6">
              © 2026 PEIDO-MATIC CORP
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
