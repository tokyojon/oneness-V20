import React from 'react';
import Navigation from '../components/Navigation';

const TasksView: React.FC = () => {
  return (
    <div className="bg-background text-on-background font-body min-h-screen pb-32">
      {/* TopAppBar */}
      <header className="flex justify-between items-center px-8 py-4 w-full sticky top-0 z-50 bg-[#faf9f6]/70 backdrop-blur-[24px] border-b border-outline-variant/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary-container overflow-hidden">
            <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5MfHOxQCpqJHVMwlIH1HweqKJe0PEIzcVaf38kEzvETJ6viCQOEosROwah2r1Vg599v_WsVJ9zP8XlWfMsSL6IQ_DMJWkMIfbV6Cjrg9DrKOkr20dNQ9Kj1HL2VI2V3eLVKpw813JgW6v0qZAWHmpdSKAIODM-tOm9oseaGrYMOB5QMAFQtIREweLZeFOitVGcujEn7aZ9nFxU8TNsSQUe49gcNUQ5jGygprOrwDQjvkzYV4wuiqRVcSw9p7gl_ih-ZOuiMjcUtlz" />
          </div>
          <h1 className="text-xl font-bold tracking-tighter text-primary font-headline uppercase">ワンネス キングダム (Oneness Kingdom)</h1>
        </div>
        <button className="w-10 h-10 flex items-center justify-center text-primary transition-transform hover:scale-110">
          <span className="material-symbols-outlined">settings_heart</span>
        </button>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <section className="mb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl">
              <span className="text-primary font-bold tracking-[0.2em] text-[10px] uppercase mb-2 block">エネルギー・リズム (Energy Rhythm)</span>
              <h2 className="font-headline text-5xl font-extrabold tracking-tight text-on-surface leading-[1.2] mb-4">タスク管理</h2>
              <p className="text-on-surface-variant text-lg font-medium opacity-80">あなたの一日のエネルギーの流れを可視化します。</p>
            </div>
            <button className="px-6 py-3 rounded-xl bg-surface-container-high text-on-surface-variant font-bold text-xs uppercase tracking-widest transition-all hover:bg-surface-container-highest border border-outline-variant/10">
              エネルギーリズム設定
            </button>
          </div>

          <div className="relative h-[300px] md:h-[400px] w-full bg-surface-container-low rounded-xl overflow-hidden flex items-end border border-outline-variant/10">
            <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent"></div>
            {/* The Arc Decoration */}
            <div className="absolute bottom-0 left-0 right-0 h-[80%] border-t-[3px] border-dashed border-primary-container/30 rounded-[100%_100%_0_0] pointer-events-none"></div>
            {/* Sun/Moon Nodes */}
            <div className="absolute left-8 bottom-24 flex flex-col items-center gap-2">
              <span className="material-symbols-outlined text-primary text-4xl">wb_sunny</span>
              <span className="text-[10px] font-bold text-primary tracking-widest">上昇 (RISE)</span>
            </div>
            <div className="absolute right-8 bottom-24 flex flex-col items-center gap-2">
              <span className="material-symbols-outlined text-tertiary text-4xl">dark_mode</span>
              <span className="text-[10px] font-bold text-tertiary tracking-widest">休息 (REST)</span>
            </div>
            {/* Bars */}
            <div className="w-full h-full flex justify-around items-end pb-12 px-20 relative z-10">
              {[20, 45, 85, 100, 70, 30, 15].map((h, i) => (
                <div key={i} className={`w-2 rounded-full transition-all duration-700 ${h === 100 ? 'bg-primary h-full shadow-[0_0_20px_rgba(112,91,62,0.4)]' : 'bg-primary-container h-['+h+'%] opacity-40'}`}></div>
              ))}
            </div>
          </div>
        </section>

        {/* Tasks Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-8">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-headline text-2xl font-bold text-on-surface">今日のフロー</h3>
              <span className="text-sm font-bold text-primary">AM 10:45</span>
            </div>
            {/* Active Task */}
            <div className="p-8 rounded-xl bg-primary text-on-primary shadow-2xl transition-all hover:scale-[1.01]">
              <div className="flex justify-between items-start mb-6">
                <span className="bg-white/20 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">ハイ・エネルギー (High Energy)</span>
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
              </div>
              <h4 className="text-2xl font-bold mb-2 font-headline">深い瞑想とクリエイティブな執筆</h4>
              <p className="text-on-primary/80 text-sm mb-6 font-medium">最もエネルギーが高い時間帯です。中断せず集中しましょう。</p>
              <div className="flex items-center gap-4">
                <button className="bg-white text-primary px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest shadow-md hover:bg-white/90">完了する</button>
                <button className="text-white/70 text-xs font-bold uppercase tracking-widest hover:text-white">15分延長</button>
              </div>
            </div>
            {/* Timeline */}
            <div className="space-y-4">
              {[
                { time: '13:00', label: '軽めのランチと散歩', sub: 'リフレッシュ時間', icon: 'schedule' },
                { time: '14:30', label: 'プロジェクトの同期会議', sub: '社会的エネルギーの活用', icon: 'groups' }
              ].map((task, i) => (
                <div key={i} className="flex items-center gap-6 p-6 rounded-lg bg-surface-container border border-transparent hover:border-primary/20 transition-all group">
                  <div className="text-center min-w-[60px]">
                    <p className="text-xs font-bold text-on-surface-variant">{task.time}</p>
                    <div className="w-0.5 h-8 bg-outline-variant/30 mx-auto my-1 rounded-full"></div>
                  </div>
                  <div className="flex-grow">
                    <h5 className="font-bold text-on-surface group-hover:text-primary transition-colors">{task.label}</h5>
                    <p className="text-xs text-on-surface-variant font-medium opacity-70">{task.sub}</p>
                  </div>
                  <span className="material-symbols-outlined text-outline-variant">{task.icon}</span>
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="p-8 rounded-xl bg-white border border-outline-variant/20 shadow-xl space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                <h3 className="font-headline text-xl font-bold text-on-surface">AIタスク提案</h3>
              </div>
              <div className="space-y-4">
                <div className="p-5 rounded-lg bg-surface-container-lowest border border-outline-variant/30 hover:border-primary/30 transition-all">
                  <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-2">低エネルギー予測</p>
                  <p className="text-sm font-bold text-on-surface mb-3 leading-relaxed">「夕方のメール処理」を15分短縮し、5分の深呼吸を取り入れませんか？</p>
                  <button className="w-full py-3 rounded-full border-2 border-primary text-primary text-[10px] font-bold uppercase tracking-widest hover:bg-primary hover:text-white transition-all">提案を採用する</button>
                </div>
                <div className="mt-8 pt-6 border-t border-outline-variant/20 text-center">
                  <img className="w-full h-32 object-cover rounded-lg mb-4 opacity-80 shadow-md" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDaI3y8hIyFRmXDhiT8N8oE7W8fA9xbKhwADeMLX3kKacfxG7xOYL9p8ACQWIoJFgeFpcXyuM0fnHAEIkhsvzYpRyW2BiCpnpDiL7NTmTI5rc6t7MMwihD8Fq1gHyUjsTe_2Ha2tCrti1OFcsRwXhRvgyTNfaYE0v5er78qTDIYDEDzDjQarW8V8KVawu8AMpVa7xN_RTA5KaN3KdGf4D3BUFHY5gUT9G3Fxhj6IkPqkYgRX_NsR-bfrJTyPUzV2Ar19kpLV8qOwLcp" />
                  <p className="text-xs text-on-surface-variant italic font-medium opacity-70">“あなたのリズムは、宇宙の鼓動と調和しています”</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <Navigation activeTab="tasks" />
    </div>
  );
};

export default TasksView;
