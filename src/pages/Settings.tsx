import React, { useState } from 'react';
import Navigation from '../components/Navigation';

const Settings: React.FC = () => {
  const [nightMode, setNightMode] = useState(true);
  const [restRhythm, setRestRhythm] = useState(false);
  const [veil, setVeil] = useState(true);

  return (
    <div className="bg-surface text-on-surface selection:bg-primary-container selection:text-on-primary-container min-h-screen pb-32">
      {/* TopAppBar */}
      <header className="flex justify-between items-center px-8 py-4 w-full sticky top-0 z-50 bg-[#faf9f6]/70 backdrop-blur-[24px] border-b border-outline-variant/10">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full overflow-hidden bg-surface-container-high">
            <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAV7cyFfIPAU9tODWvUPcP1asHM6LeyuOgJzbQ1dY2wX7-o2cln7Bhfv7bxqEloYmQoVq24qrhcclEhiIwHl8wJZVN3CwErbCZjVv5wEVOX4dtUFPuQ_IlXCe_wB2ICf5kNHzmMgdsPZjelcLFMd394o37EXFOUKn7GaakNRIU7wixpQECya7sE-SPV6VB4pCZNik0W9mGFj47eQIoS837WxTf73RXG78DpSxXEk-H8-PK2FhCvZ1dzbaNbM-hWNOi-SwghJ4YF9fR4" />
          </div>
          <h1 className="text-xl font-bold tracking-tighter text-primary font-headline uppercase">ワンネス キングダム (Oneness Kingdom)</h1>
        </div>
        <button className="w-10 h-10 flex items-center justify-center rounded-full text-primary hover:scale-110 transition-transform">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>settings_heart</span>
        </button>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-12">
        <section className="mb-16">
          <h2 className="text-4xl font-extrabold tracking-tight text-on-surface mb-2 font-headline">設定</h2>
          <p className="text-on-surface-variant leading-relaxed opacity-80 font-medium">あなたの聖域をパーソナライズし、平穏なデジタル体験をデザインしましょう。</p>
        </section>

        <div className="space-y-12">
          {/* Optimization */}
          <section>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-outline mb-6 px-2">最適化 & 休息</h3>
            <div className="bg-surface-container-low rounded-xl p-2 space-y-1 border border-outline-variant/10">
              <div 
                onClick={() => setNightMode(!nightMode)}
                className="flex items-center justify-between p-6 bg-white rounded-lg cursor-pointer hover:bg-surface-container-lowest transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary-container/20 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">bedtime</span>
                  </div>
                  <div>
                    <p className="font-bold text-on-surface">夜間瞑想モード</p>
                    <p className="text-sm text-on-surface-variant opacity-80">22:00以降、通知を柔らかな音色に変更します</p>
                  </div>
                </div>
                <div className={`w-12 h-6 rounded-full relative transition-colors ${nightMode ? 'bg-primary' : 'bg-surface-container-high'}`}>
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${nightMode ? 'translate-x-7' : 'translate-x-1'}`} />
                </div>
              </div>

              <div 
                onClick={() => setRestRhythm(!restRhythm)}
                className="flex items-center justify-between p-6 bg-white rounded-lg cursor-pointer hover:bg-surface-container-lowest transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary-container/20 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">timer</span>
                  </div>
                  <div>
                    <p className="font-bold text-on-surface">休息のリズム</p>
                    <p className="text-sm text-on-surface-variant opacity-80">45分ごとの深呼吸リマインダー</p>
                  </div>
                </div>
                <div className={`w-12 h-6 rounded-full relative transition-colors ${restRhythm ? 'bg-primary' : 'bg-surface-container-high'}`}>
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${restRhythm ? 'translate-x-7' : 'translate-x-1'}`} />
                </div>
              </div>
            </div>
          </section>

          {/* Sanctuary */}
          <section>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-outline mb-6 px-2">ホームサンクチュアリ</h3>
            <div className="bg-surface-container-low rounded-xl p-2 border border-outline-variant/10">
              <div className="p-6 bg-white rounded-lg">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary-container/20 flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined">palette</span>
                    </div>
                    <div>
                      <p className="font-bold text-on-surface">環境のトーン</p>
                      <p className="text-sm text-on-surface-variant opacity-80">空間の明るさと温かさを調整</p>
                    </div>
                  </div>
                </div>
                <input type="range" className="w-full h-1.5 bg-surface-container-high rounded-full appearance-none cursor-pointer accent-primary" />
                <div className="flex justify-between text-[10px] text-outline font-bold tracking-widest uppercase mt-4">
                  <span>霧 (Mist)</span>
                  <span>ゴールデンアワー (Golden Hour)</span>
                  <span>トワイライト (Twilight)</span>
                </div>
              </div>
            </div>
          </section>

          {/* Privacy */}
          <section>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-outline mb-6 px-2">疑似匿名性</h3>
            <div className="bg-surface-container-low rounded-xl p-2 space-y-1 border border-outline-variant/10">
              <div 
                onClick={() => setVeil(!veil)}
                className="flex items-center justify-between p-6 bg-white rounded-lg cursor-pointer hover:bg-surface-container-lowest transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary-container/20 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">masks</span>
                  </div>
                  <div>
                    <p className="font-bold text-on-surface">エッセンス・ベール</p>
                    <p className="text-sm text-on-surface-variant opacity-80">プロフィールを抽象的な幾何学模様として表示</p>
                  </div>
                </div>
                <div className={`w-12 h-6 rounded-full relative transition-colors ${veil ? 'bg-primary' : 'bg-surface-container-high'}`}>
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${veil ? 'translate-x-7' : 'translate-x-1'}`} />
                </div>
              </div>
            </div>
          </section>

          {/* Danger Zone */}
          <section className="pt-12 border-t border-outline-variant/20">
            <div className="bg-error-container/10 rounded-xl p-6 flex items-center justify-between border border-error/10">
              <div>
                <p className="font-bold text-on-surface opacity-60">アカウント削除</p>
                <p className="text-sm text-on-surface-variant opacity-80">すべての記録とつながりを抹消します</p>
              </div>
              <button className="px-6 py-2 rounded-full border border-outline-variant/30 text-[10px] font-bold text-outline hover:bg-error hover:text-white hover:border-error transition-all uppercase tracking-widest">
                実行
              </button>
            </div>
          </section>
        </div>
      </main>

      <Navigation activeTab="settings" />
    </div>
  );
};

export default Settings;
