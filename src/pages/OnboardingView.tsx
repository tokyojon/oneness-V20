import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createClient } from '../utils/supabase/client';

const OnboardingView: React.FC = () => {
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState<'entity' | 'anonymous'>('anonymous');
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<any>(null);
  const supabase = createClient();

  useEffect(() => {
    async function checkUser() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate('/auth');
      } else {
        setUser(user);
      }
    }
    checkUser();
  }, [supabase, navigate]);

  const handleComplete = async () => {
    if (!user) return;
    setLoading(true);

    try {
      const { error } = await supabase
        .from('profiles')
        .update({
          soul_archetype: 'The Harmonizer', // Dynamic choice in future
          anonymity_level: selectedType === 'anonymous' ? 100 : 0,
        })
        .eq('id', user.id);

      if (error) throw error;
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-background text-on-surface font-body selection:bg-primary-container selection:text-on-primary-container min-h-screen flex flex-col items-center overflow-x-hidden relative">
      <main className="w-full max-w-4xl px-6 pt-12 md:pt-24 pb-32 flex-grow flex flex-col items-center relative z-10">
        {/* Progress Indicator */}
        <div className="w-full flex justify-center mb-16">
          <div className="flex items-center gap-4">
            <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_rgba(112,91,62,0.5)]"></div>
            <div className="h-[1px] w-12 bg-gradient-to-r from-primary to-primary-container opacity-40"></div>
            <div className="w-10 h-10 rounded-full border border-primary-container flex items-center justify-center p-1 bg-white shadow-lg">
              <span className="material-symbols-outlined text-primary text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
            </div>
            <div className="h-[1px] w-24 bg-gradient-to-r from-primary-container to-surface-container opacity-40"></div>
            <div className="w-2 h-2 rounded-full bg-surface-container-highest opacity-50"></div>
          </div>
        </div>

        {/* Character Creation Feedback */}
        <section className="w-full text-center mb-12 space-y-4">
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary opacity-60">ペルソナの誕生 (Birth of a Persona)</span>
          <h1 className="font-headline text-4xl md:text-5xl font-extrabold tracking-tight text-on-surface">あなたのキャラクターが誕生しました</h1>
          <p className="text-on-surface-variant font-medium tracking-wide italic opacity-80">肖像画を制作し、魂の形式を整えています...</p>
        </section>

        {/* Main Content Area */}
        <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-8 mb-16 items-stretch">
          {/* Left: Portrait Generation Card */}
          <div className="md:col-span-12 lg:col-span-7 bg-white/50 backdrop-blur-md rounded-2xl p-8 relative overflow-hidden flex flex-col items-center justify-center min-h-[400px] border border-outline-variant/10 shadow-sm">
            <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(212,185,150,0.1)_0%,rgba(250,249,246,0)_70%)]"></div>
            <div className="relative z-10 w-full flex flex-col items-center">
              <div className="relative w-72 h-72 mb-10">
                <div className="absolute inset-x-0 inset-y-0 rounded-full border border-primary/20 animate-ping opacity-30"></div>
                <div className="absolute inset-0 rounded-full border-2 border-primary/10 animate-pulse"></div>
                <div className="w-full h-full rounded-full overflow-hidden shadow-2xl border-4 border-white relative">
                  <img 
                    alt="Soul Portrait" 
                    className="w-full h-full object-cover scale-110" 
                    src={user?.user_metadata?.avatar_url || "https://lh3.googleusercontent.com/aida-public/AB6AXuB5mMc3iik-sS4F5zOmAeRvRhApcdbEjI64r-mx8-JJHiP3vRvvH1AErZWTS19mG4kx0OSOi9pMJA3uJ_uQG4W5wGu0U9ZLlihD03IJtwTl0QMnEJYIjbIKTf83SHa53cyF_yi9aI5utY_aI-DOC_HhAdxrSG62OEcUvjR_VGV4tDJKqPuedAnJWWhV_NnzKyzgWNoqpDdk86aznGHdMwQGjVk9Oya-fxNZlQJGR1Pz6RG9cE3xiIQ7aubevqv5RkdjqgPA2Lc38_0l"}
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-white/10"></div>
                </div>
              </div>
              <div className="text-center space-y-2">
                <span className="text-[10px] font-bold tracking-[0.2em] text-primary uppercase opacity-70">現在の状態 (Current State)</span>
                <h3 className="text-2xl font-headline font-extrabold text-on-surface">調律者 (The Harmonizer)</h3>
                <p className="text-xs text-on-surface-variant font-medium uppercase tracking-[0.1em] opacity-60">レベル1 ソウル・カタリスト (Level 1 Soul Catalyst)</p>
              </div>
            </div>
          </div>

          {/* Right: Personality Choice Block */}
          <div className="md:col-span-12 lg:col-span-5 flex flex-col gap-6">
            <div className="p-8 rounded-2xl bg-white/80 backdrop-blur-md border border-outline-variant/10 flex flex-col justify-center shadow-sm h-full">
              <h2 className="font-headline text-lg font-extrabold mb-8 text-on-surface uppercase tracking-tight">存在の形式を選択してください</h2>
              <div className="space-y-4">
                {/* Option 1: Entity */}
                <button 
                  onClick={() => setSelectedType('entity')}
                  className={`w-full group flex items-center gap-5 p-5 rounded-xl transition-all duration-500 hover:translate-y-[-2px] text-left border-2 ${selectedType === 'entity' ? 'bg-primary/5 border-primary shadow-md' : 'bg-surface-container-low border-transparent hover:bg-surface-container-high'}`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${selectedType === 'entity' ? 'bg-primary text-white shadow-lg' : 'bg-white text-on-surface-variant shadow-inner'}`}>
                    <span className="material-symbols-outlined font-bold">person_pin</span>
                  </div>
                  <div className="flex-1">
                    <div className="text-on-surface font-extrabold text-sm uppercase tracking-tight">実体</div>
                    <div className="text-[10px] text-on-surface-variant font-bold opacity-60 uppercase tracking-widest">真実のアイデンティティとのつながり (True Identity Connection)</div>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 transition-all flex items-center justify-center ${selectedType === 'entity' ? 'border-primary' : 'border-outline-variant'}`}>
                    {selectedType === 'entity' && <div className="w-2.5 h-2.5 rounded-full bg-primary"></div>}
                  </div>
                </button>

                {/* Option 2: Anonymous */}
                <button 
                  onClick={() => setSelectedType('anonymous')}
                  className={`w-full group flex items-center gap-5 p-5 rounded-xl transition-all duration-500 hover:translate-y-[-2px] text-left border-2 ${selectedType === 'anonymous' ? 'bg-primary/5 border-primary shadow-md' : 'bg-surface-container-low border-transparent hover:bg-surface-container-high'}`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${selectedType === 'anonymous' ? 'bg-primary text-white shadow-lg' : 'bg-white text-on-surface-variant shadow-inner'}`}>
                    <span className="material-symbols-outlined font-bold">visibility_off</span>
                  </div>
                  <div className="flex-1">
                    <div className="text-on-surface font-extrabold text-sm uppercase tracking-tight">匿名</div>
                    <div className="text-[10px] text-on-surface-variant font-bold opacity-60 uppercase tracking-widest">匿名の存在 (Anonymous Presence)</div>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 transition-all flex items-center justify-center ${selectedType === 'anonymous' ? 'border-primary' : 'border-outline-variant'}`}>
                    {selectedType === 'anonymous' && <div className="w-2.5 h-2.5 rounded-full bg-primary"></div>}
                  </div>
                </button>
              </div>
            </div>
            {/* Insight Card */}
            <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10 shadow-inner">
              <div className="flex items-center gap-3 mb-3">
                <span className="material-symbols-outlined text-primary text-sm">lightbulb</span>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">インサイト (Insight)</span>
              </div>
              <p className="text-sm leading-relaxed text-on-surface-variant font-medium italic opacity-80">
                "あなたのアーキタイプは、砂漠の風の静かな強さと共鳴しています。あなたはつながりを求めつつも、自己の神聖な境界を大切にしています (Your archetype resonates with the quiet strength of the desert wind. You seek connection, yet value the sacred boundaries of the self.)"
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 flex justify-center items-center pb-12 pointer-events-none">
        <div className="bg-[#faf9f6]/70 backdrop-blur-[24px] rounded-full w-[90%] max-w-lg p-3 flex items-center justify-between pointer-events-auto shadow-2xl border border-white/40">
          <button 
            onClick={() => navigate('/auth')}
            className="flex items-center gap-2 px-8 py-4 text-[#4d463c] font-bold text-[10px] uppercase tracking-[0.2em] hover:opacity-100 transition-all opacity-60"
          >
            <span className="material-symbols-outlined text-lg">navigate_before</span>
            <span>戻る</span>
          </button>
          <button 
            onClick={handleComplete}
            disabled={loading}
            className="bg-primary text-white rounded-full px-12 py-4 flex items-center gap-3 shadow-xl hover:scale-105 active:scale-95 transition-all font-bold text-[10px] uppercase tracking-[0.2em] disabled:opacity-50"
          >
            <span>{loading ? "調整中... (Aligning...)" : "入国する"}</span>
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
          </button>
        </div>
      </nav>

      {/* Subtle Textures */}
      <div className="fixed inset-0 pointer-events-none opacity-10 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]"></div>
    </div>
  );
};

export default OnboardingView;
