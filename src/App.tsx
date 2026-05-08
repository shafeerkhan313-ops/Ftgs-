/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Mic, Music, Download, Bluetooth } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'player' | 'downloads' | 'settings'>('player');
  const [isMicOn, setIsMicOn] = useState(false);
  const [isConnected, setIsConnected] = useState(false);

  return (
    <div className="min-h-screen bg-bg-dark text-text-light font-sans">
      <header className="flex items-center justify-between p-6 border-b border-white/10">
        <h1 className="text-3xl font-black tracking-tighter text-accent">FTGS</h1>
        <div 
          onClick={() => setIsConnected(!isConnected)}
          className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest cursor-pointer border ${isConnected ? 'border-accent text-accent' : 'border-gray-800 text-gray-500'}`}
        >
          <Bluetooth size={14} />
          {isConnected ? 'Sync Active' : 'Disconnected'}
        </div>
      </header>

      <main className="p-6">
        {activeTab === 'player' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
            <div className="bg-[#111111] p-8 rounded-none border border-white/5 text-center">
              <p className="text-[10px] uppercase tracking-[0.3em] text-gray-500 mb-4">Now Streaming to Car Audio</p>
              <h2 className="text-5xl font-serif italic mb-2 tracking-tight">Bohemian Rhapsody</h2>
              <p className="text-xl font-light text-accent mb-8">Queen</p>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-accent w-1/3"></div>
              </div>
            </div>
            
            <button
              onClick={() => setIsMicOn(!isMicOn)}
              className={`w-full flex items-center justify-center gap-3 py-6 font-bold uppercase tracking-widest transition-all ${isMicOn ? 'bg-red-600 text-white' : 'bg-accent text-bg-dark'}`}
            >
              <Mic size={20} />
              {isMicOn ? 'Microphone LIVE' : 'Activate Microphone'}
            </button>
          </motion.div>
        )}
        
        {activeTab === 'downloads' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <h2 className="text-xl font-bold uppercase tracking-widest text-gray-500">Karaoke Downloads</h2>
            <div className="bg-[#111111] p-6 flex items-center justify-between border border-white/5">
              <span className="font-mono">Bohemian Rhapsody</span>
              <button className="text-accent font-bold uppercase text-[11px]">Download</button>
            </div>
          </motion.div>
        )}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 p-6 bg-bg-dark border-t border-white/10 flex justify-between items-center text-[11px] font-bold tracking-widest uppercase">
        <button onClick={() => setActiveTab('player')} className={activeTab === 'player' ? 'text-accent' : 'text-white opacity-40'}>
          Library
        </button>
        <button onClick={() => setActiveTab('downloads')} className={activeTab === 'downloads' ? 'text-accent' : 'text-white opacity-40'}>
          Downloads
        </button>
      </nav>
    </div>
  );
}

