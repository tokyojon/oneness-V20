import React, { useState, useEffect } from 'react';
import { createClient } from '../utils/supabase/client';
import Navigation from '../components/Navigation';
import { useProfile } from '../hooks/useProfile';

const ProfileView: React.FC = () => {
  const { profile: initialProfile, loading } = useProfile();
  const [profile, setProfile] = useState<any>(null);
  const [anonymity, setAnonymity] = useState(50);
  const [saving, setSaving] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    if (initialProfile) {
      setProfile(initialProfile);
      setAnonymity(initialProfile.anonymity_level);
    }
  }, [initialProfile]);

  const handleUpdateAnonymity = async (val: number) => {
    setAnonymity(val);
    setSaving(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      await supabase
        .from('profiles')
        .update({ anonymity_level: val })
        .eq('id', user.id);
    }
    setSaving(false);
  };

  if (loading || !profile) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="bg-surface text-on-surface font-body selection:bg-primary-container selection:text-on-primary-container min-h-screen pb-32">
      {/* TopAppBar */}
      <nav className="bg-[#faf9f6]/70 backdrop-blur-[24px] flex justify-between items-center px-8 py-4 w-full sticky top-0 z-50 border-b border-outline-variant/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden bg-surface-container-highest border border-outline-variant/10">
            <img className="w-full h-full object-cover" src={profile.avatar_url || "https://lh3.googleusercontent.com/aida-public/AB6AXuCRHCyTYeY9cxk3Y3f_lzoVtu-BYO8hFvjDX0XsrDZiQfJ4tHeM1toGVSYSJjeY2suusMf2gBnnEBCPHNeziDub6uoB_2MGgZ5ecndg9Ryke0lHSNOCUQX1E3V_i_Ou_oFgE-h4c_HfDlSzQUueFnbAMUSunpVaqKyUmMvxndwp4KzXVPYhdlLKxOM6OTQONNJk31Hwq24zxdi61OF7c4rJdtOXmcUbdcT-a2kFmYxEMOM_mSglMzIuKqyrdbiTCaEAQxXyjd97YZeW"} />
          </div>
          <span className="text-xl font-bold tracking-tighter text-[#705b3e] font-headline uppercase">ワンネス キングダム (Oneness Kingdom)</span>
        </div>
        <button className="material-symbols-outlined text-[#705b3e] hover:scale-110 transition-transform">settings_heart</button>
      </nav>

      <main className="max-w-screen-xl mx-auto px-6 pt-8">
        {/* Dual Identity Header */}
        <header className="relative mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-outline-variant/20 rounded-2xl overflow-hidden border border-outline-variant/10 shadow-lg">
            {/* Persona Side */}
            <div className="relative p-12 flex flex-col items-center justify-center bg-white text-center min-h-[400px]">
              <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(circle,rgba(112,91,62,0.2)_0%,rgba(250,249,246,0)_70%)]"></div>
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-40 h-40 rounded-full bg-primary-container mb-6 mx-auto overflow-hidden ring-8 ring-surface-container-low shadow-2xl relative group">
                  <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src={profile.avatar_url || "/placeholder.png"} />
                  <div className="absolute inset-0 bg-primary/10 mix-blend-color"></div>
                </div>
                <h2 className="text-2xl font-extrabold font-headline mb-2 text-primary uppercase tracking-tight">{profile.soul_archetype || "Neutral Archetype"}</h2>
                <p className="text-on-surface-variant text-[10px] font-bold uppercase tracking-[0.3em] opacity-60">魂の断片 #882 (Soul Fragment #882)</p>
              </div>
            </div>
            {/* Real Identity Side */}
            <div className="relative p-12 flex flex-col items-center justify-center bg-surface-container-lowest text-center min-h-[400px]">
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-40 h-40 rounded-full bg-surface-container-highest mb-6 mx-auto overflow-hidden ring-8 ring-white shadow-2xl group">
                  <img className="w-full h-full object-cover grayscale opacity-80" src={profile.avatar_url || "/placeholder.png"} />
                </div>
                <h2 className="text-2xl font-extrabold font-headline mb-2 text-on-surface uppercase tracking-tight">{profile.full_name || "New Citizen"}</h2>
                <p className="text-on-surface-variant text-[10px] font-bold uppercase tracking-[0.3em] opacity-60">本人確認済み (Identity Verified)</p>
              </div>
            </div>
          </div>

          {/* Anonymity Slider */}
          <div className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2 w-full max-w-md px-4">
            <div className={`bg-white/90 backdrop-blur-2xl p-8 rounded-2xl shadow-2xl border border-outline-variant/20 transition-all ${saving ? 'opacity-70 scale-95' : ''}`}>
              <div className="flex justify-between items-center mb-6">
                <span className="text-[10px] font-bold tracking-[0.2em] text-on-surface-variant uppercase">プロフィールの本質のベール (Profile Essence Veil)</span>
                <span className={`material-symbols-outlined transition-colors ${anonymity > 60 ? 'text-primary' : 'text-on-surface-variant opacity-30'}`} style={{ fontVariationSettings: anonymity > 60 ? "'FILL' 1" : "" }}>{anonymity > 60 ? 'visibility_off' : 'visibility'}</span>
              </div>
              <div className="relative w-full">
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={anonymity} 
                  onChange={(e) => handleUpdateAnonymity(parseInt(e.target.value))}
                  className="w-full h-2 bg-surface-container-highest rounded-full appearance-none cursor-pointer accent-primary"
                />
              </div>
              <div className="flex justify-between mt-4 text-[9px] font-extrabold text-on-surface-variant uppercase tracking-widest">
                <span className={anonymity < 33 ? 'text-primary' : ''}>透明 (Transparent)</span>
                <span className={anonymity >= 33 && anonymity <= 66 ? 'text-primary' : ''}>調和 (Harmonious)</span>
                <span className={anonymity > 66 ? 'text-primary' : ''}>イーサリアル (Ethereal (Anon))</span>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-32">
          <section className="lg:col-span-8 space-y-10">
            <div className="bg-white p-10 rounded-2xl border border-outline-variant/10 shadow-sm">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shadow-inner">
                  <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                </div>
                <h3 className="text-3xl font-extrabold font-headline tracking-tight text-on-surface">覚醒した能力</h3>
              </div>
              <div className="flex flex-wrap gap-4">
                {[
                  { icon: 'psychology', label: '深層対話力', active: true },
                  { icon: 'architecture', label: '空間概念設計', active: true },
                  { icon: 'brush', label: '抽象表現', active: false },
                  { icon: 'groups', label: 'コミュニティ共鳴', active: false },
                ].map((skill, i) => (
                  <div key={i} className={`px-8 py-5 rounded-xl font-bold text-xs uppercase tracking-[0.15em] flex items-center gap-3 transition-all hover:scale-105 border-2 ${skill.active ? 'bg-primary text-white border-primary shadow-lg' : 'bg-surface-container-low text-on-surface-variant border-transparent opacity-60'}`}>
                    <span className="material-symbols-outlined text-lg">{skill.icon}</span>
                    <span>{skill.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-10 rounded-2xl border border-outline-variant/10 shadow-sm">
              <div className="flex justify-between items-center mb-10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shadow-inner">
                    <span className="material-symbols-outlined text-3xl">history_edu</span>
                  </div>
                  <h3 className="text-3xl font-extrabold font-headline tracking-tight text-on-surface">貢献ログ</h3>
                </div>
                <button className="text-primary font-bold text-xs uppercase tracking-widest hover:underline">全タイムライン (Full Timeline)</button>
              </div>
              <div className="space-y-6">
                <div className="flex items-start gap-6 p-6 rounded-xl bg-surface-container-low border border-outline-variant/5 shadow-inner hover:bg-white transition-all group">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shrink-0 text-primary shadow-sm border border-outline-variant/10">
                    <span className="material-symbols-outlined">volunteer_activism</span>
                  </div>
                  <div className="flex-grow">
                    <div className="flex justify-between mb-1">
                      <h4 className="font-extrabold text-sm uppercase tracking-tight">精神的メンターシップ</h4>
                      <span className="text-[10px] font-bold text-on-surface-variant opacity-60">2日前 (2 days ago)</span>
                    </div>
                    <p className="text-sm text-on-surface-variant leading-relaxed font-medium">参加者に魂の方向性を示し、調和を促しました。</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <aside className="lg:col-span-4 space-y-8">
            <div className="bg-primary p-10 rounded-2xl text-on-primary relative overflow-hidden shadow-2xl border border-white/10">
              <div className="absolute -right-12 -bottom-12 opacity-10 transform rotate-12">
                <span className="material-symbols-outlined text-[14rem]">spa</span>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-70 mb-8 block">ペルソナ共鳴 (Persona Resonance)</span>
              <div className="space-y-8">
                <div>
                  <div className="flex justify-between mb-3 items-end">
                    <span className="text-[10px] uppercase font-bold tracking-widest opacity-80">スピリチュアル同期率</span>
                    <span className="text-xl font-headline font-extrabold">92%</span>
                  </div>
                  <div className="h-2 bg-white/20 rounded-full overflow-hidden shadow-inner font-bold"><div className="h-full bg-white w-[92%] shadow-[0_0_10px_rgba(255,255,255,0.5)]"></div></div>
                </div>
                <div>
                  <div className="flex justify-between mb-3 items-end">
                    <span className="text-[10px] uppercase font-bold tracking-widest opacity-80">貢献階級 (Rank)</span>
                    <span className="text-xl font-headline font-extrabold">{profile.role}</span>
                  </div>
                  <div className="h-2 bg-white/20 rounded-full overflow-hidden shadow-inner"><div className="h-full bg-white w-[65%] shadow-[0_0_10px_rgba(255,255,255,0.5)]"></div></div>
                </div>
              </div>
              <button className="w-full mt-12 py-5 bg-white text-primary font-extrabold text-[10px] uppercase tracking-[0.2em] rounded-xl hover:bg-surface-container-lowest transition-all shadow-xl active:scale-95">
                能力を拡張する
              </button>
            </div>
            
            <div className="bg-white p-8 rounded-2xl border border-outline-variant/10 shadow-sm text-center space-y-4">
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest opacity-60">ステータス (Status)</span>
              <div className="flex items-center justify-center gap-2 text-primary font-bold uppercase tracking-widest text-[10px]">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                ジェネシス・オラクルに接続中 (Connected to Genesis Oracle)
              </div>
            </div>
          </aside>
        </div>
      </main>

      <Navigation activeTab="profile" />
    </div>
  );
};

export default ProfileView;
