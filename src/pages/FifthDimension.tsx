import React from 'react';
import { useNavigate } from 'react-router-dom';

const FifthDimension: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#0a0a0a] font-body text-surface min-h-screen overflow-hidden relative">
      {/* AR Background Canvas Layer */}
      <div className="fixed inset-0 z-0 bg-[radial-gradient(circle_at_50%_50%,#1a1a2e_0%,#0a0a0a_100%)]">
        <div className="absolute inset-0 opacity-40 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
        {/* Animated Nebula Effects */}
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-primary/10 blur-[120px]"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-tertiary/10 blur-[120px]"></div>
        
        {/* Central Spiritual Monolith */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
          <div className="relative w-64 h-64 flex items-center justify-center">
            <div className="absolute inset-0 border-2 border-primary-container/20 rounded-full animate-pulse"></div>
            <div className="absolute inset-4 border border-primary-container/10 rounded-full"></div>
            <div className="w-32 h-32 bg-white/5 backdrop-blur-3xl rounded-full flex items-center justify-center border border-primary-container/30 shadow-[0_0_20px_rgba(212,185,150,0.3)]">
              <span className="material-symbols-outlined text-primary-container text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
            </div>
            {/* Orbiting Nodes */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-12 animate-bounce">
              <div className="w-4 h-4 bg-primary-container rounded-full shadow-[0_0_12px_rgba(212,185,150,0.4)]"></div>
            </div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-12 opacity-60">
              <div className="w-3 h-3 bg-tertiary-container rounded-full shadow-[0_0_12px_rgba(187,199,221,0.4)]"></div>
            </div>
          </div>
          <div className="mt-12 text-center">
            <h1 className="font-headline text-3xl font-bold tracking-tighter text-primary-container mb-2">第五次元の視点</h1>
            <p className="text-white/40 text-sm tracking-widest uppercase font-medium">Fifth Dimension Perspective</p>
          </div>
        </div>
      </div>

      {/* UI Overlay Layer */}
      <div className="relative z-10 h-screen flex flex-col justify-between p-8 pointer-events-none">
        {/* Top Bar */}
        <div className="flex justify-between items-start pointer-events-auto">
          <div className="bg-white/5 backdrop-blur-3xl px-6 py-3 rounded-xl flex items-center gap-4 border border-white/10">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-primary-container/30">
              <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVB9CTTet3e3YIwh6zAzUHSXcs_5efJ-KVtzt2qm0O5kUnMVbpy7l7sIYo6rTbbg3P9IfjjJ3L-jaiYPLwIwn56jr_5NVc9JM3AQwRcGoL4mkkrL8-uzAxGd-fMNkMkp-lllE23TFpJrdbPF2pmAjnTIA9qbsiHbpqt1UXyhL-ls9v4SchcM2_eXn1AipGADVqR9AY-BvvwDyxOMZ7zadBslr_JYe9EfMJQDYx0Fok9SPX7kckmeh_COKlc-rAE42S52bgMLRt6paw" />
            </div>
            <div>
              <div className="text-[10px] text-primary-container/70 font-bold tracking-widest uppercase">ペルソナ・レベル (Persona Level)</div>
              <div className="text-white font-headline font-semibold">超越者級 (Ascendant)</div>
            </div>
          </div>
          <button 
            onClick={() => navigate('/dashboard')}
            className="w-12 h-12 bg-white/5 backdrop-blur-3xl rounded-full flex items-center justify-center hover:scale-110 transition-all text-white/70 hover:text-white border border-white/10"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Left Side Prompts */}
        <div className="flex flex-col gap-6 max-w-xs pointer-events-auto">
          <div className="bg-white/5 backdrop-blur-3xl p-6 rounded-lg border-l-4 border-primary-container border-y border-r border-white/10 shadow-2xl">
            <div className="flex items-center gap-2 mb-3">
              <span className="material-symbols-outlined text-primary-container text-sm">emergency_share</span>
              <span className="text-[10px] font-bold tracking-tighter text-primary-container/80 uppercase">クエスト・インタラクション (Quest Interaction)</span>
            </div>
            <p className="text-white text-sm leading-relaxed mb-4">魂の共鳴が始まりました。周囲のノードに触れて、次元の壁を薄くしてください。</p>
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
              <div className="h-full w-2/3 bg-primary-container rounded-full"></div>
            </div>
            <div className="mt-2 flex justify-between text-[10px] text-white/40 font-bold">
              <span>進行状況 (PROGRESSION)</span>
              <span>68%</span>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <button className="bg-white/5 backdrop-blur-3xl py-3 px-4 rounded-md flex items-center justify-between group hover:bg-white/10 transition-all border border-white/10">
              <span className="text-white/80 text-xs font-bold uppercase tracking-widest">次元を同期する</span>
              <span className="material-symbols-outlined text-primary-container opacity-0 group-hover:opacity-100 transition-opacity">chevron_right</span>
            </button>
            <button className="bg-white/5 backdrop-blur-3xl py-3 px-4 rounded-md flex items-center justify-between group hover:bg-white/10 transition-all border border-white/10">
              <span className="text-white/80 text-xs font-bold uppercase tracking-widest">光の記憶を辿る</span>
              <span className="material-symbols-outlined text-primary-container opacity-0 group-hover:opacity-100 transition-opacity">chevron_right</span>
            </button>
          </div>
        </div>

        {/* Bottom Controls */}
        <div className="flex justify-between items-end pointer-events-auto">
          <button className="flex items-center gap-3 text-white/50 hover:text-white transition-colors py-4 px-2">
            <span className="material-symbols-outlined text-sm">restart_alt</span>
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase">ゲームをリセットする (Reset Game)</span>
          </button>
          {/* Action Hub */}
          <div className="flex items-center gap-4">
            <div className="bg-white/5 backdrop-blur-3xl p-2 rounded-full flex gap-2 border border-white/10">
              <button className="w-12 h-12 rounded-full flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all">
                <span className="material-symbols-outlined">map</span>
              </button>
              <button className="w-12 h-12 rounded-full flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all">
                <span className="material-symbols-outlined">inventory_2</span>
              </button>
              <button className="w-12 h-12 rounded-full flex items-center justify-center bg-primary-container text-on-primary-container shadow-[0_0_20px_rgba(212,185,150,0.5)] hover:scale-110 transition-transform">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>add</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Decorations */}
      <div className="fixed top-1/4 right-10 w-px h-32 bg-gradient-to-b from-transparent via-[#d4b996] to-transparent opacity-20"></div>
      <div className="fixed bottom-40 left-12 flex flex-col gap-2">
        <div className="w-1 h-1 bg-primary-container/40 rounded-full"></div>
        <div className="w-1 h-1 bg-primary-container/30 rounded-full"></div>
        <div className="w-1 h-1 bg-primary-container/20 rounded-full"></div>
      </div>
    </div>
  );
};

export default FifthDimension;
