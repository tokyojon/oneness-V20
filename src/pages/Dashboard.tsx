import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navigation from '../components/Navigation';
import { useProfile } from '../hooks/useProfile';
import { createClient } from '../utils/supabase/client';
import type { MarketplaceItem, CommunityThread } from '../types';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { profile, loading: profileLoading } = useProfile();
  const [items, setItems] = useState<MarketplaceItem[]>([]);
  const [threads, setThreads] = useState<CommunityThread[]>([]);
  const supabase = createClient();

  useEffect(() => {
    async function fetchData() {
      // Fetch recent marketplace items
      const { data: itemData } = await supabase
        .from('marketplace_items')
        .select('*')
        .limit(2);
      if (itemData) setItems(itemData);

      // Fetch recent community threads
      const { data: threadData } = await supabase
        .from('community_threads')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(2);
      if (threadData) setThreads(threadData);
    }
    fetchData();
  }, [supabase]);

  if (profileLoading) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="bg-surface font-body text-on-surface min-h-screen pb-32">
      {/* TopAppBar */}
      <header className="sticky top-0 z-50 bg-[#faf9f6]/70 backdrop-blur-xl transition-all duration-400 border-b border-outline-variant/10">
        <div className="flex justify-between items-center px-8 py-4 w-full max-w-screen-2xl mx-auto">
          <div className="flex items-center gap-4">
            <div 
              className="w-10 h-10 rounded-full bg-primary-container overflow-hidden cursor-pointer hover:ring-2 hover:ring-primary/20 transition-all border border-outline-variant/10"
              onClick={() => navigate('/profile')}
            >
              <img 
                alt="Profile Avatar" 
                className="w-full h-full object-cover" 
                src={profile?.avatar_url || "https://lh3.googleusercontent.com/aida-public/AB6AXuC94ZxVOvwQ_FyAeOexsacWBd1xdmFDFYtRZws0UC3Wxvmho-4-00gaJI6RW2mwWWJyJmUQhVvofrLObTv3NCk8tOZ-bHx95IF-CCDFrkRlR7ZrQpcCJ3B1Wjve6EhLISkN6vQuXtiXwCWN4W2M0gymFEOToRZksCyRi3ca0mrJSKk6jXtD0zmLbBXYA-rk4ojwBxTnsmtu0arBqR0Qaqa2AqXg2GP1oHKV82vQWA5bU1_WJffAhbDXaQivKdHjo96pG5aNMdFO_KAr"}
              />
            </div>
            <h1 className="text-xl font-bold tracking-tighter text-[#705b3e] uppercase font-headline">ワンネス キングダム (Oneness Kingdom)</h1>
          </div>
          <button 
            onClick={() => navigate('/settings')}
            className="text-[#705b3e] hover:opacity-80 transition-opacity duration-400 p-2 rounded-full hover:bg-surface-container"
          >
            <span className="material-symbols-outlined">settings</span>
          </button>
        </div>
      </header>

      <main className="px-6 mt-4 max-w-md mx-auto space-y-6">
        {/* Welcome Hero Section */}
        <section className="space-y-1">
          <p className="text-on-surface-variant font-label text-[10px] uppercase tracking-[0.2em] font-bold">デジタル聖域 (Digital Sanctuary)</p>
          <h2 className="text-3xl font-headline font-extrabold tracking-tight text-on-surface">
            {profile?.full_name ? `ようこそ、${profile.full_name}さん (Welcome, ${profile.full_name})` : "おはようございます (Good Morning)"}
          </h2>
        </section>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-2 gap-4">
          {/* Profile Summary Card */}
          <div 
            onClick={() => navigate('/profile')}
            className="col-span-2 bento-card bg-white rounded-xl p-6 flex items-center justify-between shadow-sm cursor-pointer hover:bg-surface-container-low transition-all border border-outline-variant/10"
          >
            <div className="space-y-3">
              <div>
                <p className="text-[10px] text-on-surface-variant uppercase tracking-widest font-bold mb-1 opacity-70">現在の称号 (Role)</p>
                <p className="text-lg font-headline font-bold text-primary">{profile?.role || "Citizen"}</p>
              </div>
              <div>
                <p className="text-[10px] text-on-surface-variant uppercase tracking-widest font-bold mb-1 opacity-70">ソウル・アーキタイプ (Soul Archetype)</p>
                <p className="text-sm text-on-surface font-semibold">{profile?.soul_archetype || "ニュートラル (Neutral)"}</p>
              </div>
            </div>
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-primary to-primary-container flex items-center justify-center text-on-primary shadow-lg border-2 border-white">
              <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            </div>
          </div>

          {/* Stats: Honor Points */}
          <div className="col-span-1 bento-card bg-surface-container-low rounded-xl p-5 space-y-2 border border-outline-variant/10 shadow-sm">
            <div className="flex items-center gap-2 text-primary">
              <span className="material-symbols-outlined text-sm">auto_awesome</span>
              <p className="text-[10px] font-bold uppercase tracking-widest">名誉ポイント (Honor Points)</p>
            </div>
            <p className="text-2xl font-headline font-extrabold text-on-surface">{profile?.honor_points || 0}</p>
            <p className="text-[10px] text-on-surface-variant font-medium italic opacity-70">+0 今週 (+0 This Week)</p>
          </div>

          {/* Stats: WNP Balance */}
          <div className="col-span-1 bento-card bg-surface-container-low rounded-xl p-5 space-y-2 border border-outline-variant/10 shadow-sm">
            <div className="flex items-center gap-2 text-primary">
              <span className="material-symbols-outlined text-sm">token</span>
              <p className="text-[10px] font-bold uppercase tracking-widest">WNP残高 (WNP Balance)</p>
            </div>
            <p className="text-2xl font-headline font-extrabold text-on-surface">{profile?.wnp_balance?.toFixed(0) || 0}</p>
            <p className="text-[10px] text-on-surface-variant font-medium italic opacity-70">最後の取引: -- (Last transaction: --)</p>
          </div>

          {/* AI Sanctuary Chat */}
          <div className="col-span-2 bento-card bg-primary text-on-primary rounded-xl p-6 overflow-hidden relative group cursor-pointer hover:shadow-xl transition-all shadow-lg">
            <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary-container opacity-30"></div>
            <div className="relative z-10 space-y-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined animate-pulse">psychology</span>
                <h3 className="text-xs font-headline font-bold tracking-widest uppercase">AI聖域チャット (AI Sanctuary Chat)</h3>
              </div>
              <p className="text-sm leading-relaxed opacity-90 font-medium">キングダムの理念、WNPの仕組み、あるいは調和について何でもお尋ねください。</p>
              <div className="bg-white/15 backdrop-blur-md rounded-lg p-3 flex items-center justify-between border border-white/10 group-hover:bg-white/20 transition-all">
                <span className="text-[10px] uppercase tracking-widest font-bold">ソウルキーパーに尋ねる... (Ask the Soul Keeper...)</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </div>
            </div>
          </div>

          {/* Recent Activity (Community) */}
          <div className="col-span-2 bento-card bg-white rounded-xl p-6 space-y-4 border border-outline-variant/10 shadow-sm">
            <div className="flex justify-between items-center">
              <h3 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.2em] opacity-80">コミュニティ・ハブ (Community Hub)</h3>
              <button 
                onClick={() => navigate('/community')}
                className="text-[10px] text-primary font-bold uppercase tracking-widest hover:underline"
              >
                ハブを探索する (Explore Hub)
              </button>
            </div>
            <div className="space-y-4">
              {threads.length > 0 ? threads.map(thread => (
                 <div key={thread.id} className="flex gap-3 items-center p-3 rounded-lg hover:bg-surface-container-low transition-all cursor-pointer">
                    <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center">
                      <span className="material-symbols-outlined text-primary text-xs">forum</span>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-on-surface line-clamp-1">{thread.title}</p>
                      <p className="text-[10px] text-on-surface-variant font-medium uppercase tracking-widest">{thread.category}</p>
                    </div>
                 </div>
              )) : (
                <div className="text-center py-4 text-xs text-on-surface-variant font-medium opacity-60">
                   タウンホールでの会話に参加しましょう (Join the conversation in the Town Hall)
                </div>
              )}
            </div>
          </div>

          {/* Marketplace Preview */}
          <div 
            onClick={() => navigate('/marketplace')}
            className="col-span-2 bento-card bg-white rounded-xl p-6 space-y-4 cursor-pointer hover:bg-surface-container-low transition-all border border-outline-variant/10 shadow-sm"
          >
            <h3 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.2em] opacity-80">ディバイン・マーケット (Divine Market)</h3>
            <div className="grid grid-cols-2 gap-3">
              {items.length > 0 ? items.map(item => (
                <div key={item.id} className="aspect-square rounded-xl overflow-hidden bg-surface relative group shadow-inner border border-outline-variant/5">
                  <img alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src={item.image_url || "/placeholder.png"} />
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/70 to-transparent">
                    <p className="text-[10px] text-white font-bold tracking-wide line-clamp-1">{item.name}</p>
                    <p className="text-[8px] text-primary-fixed font-bold uppercase tracking-widest">{item.price} WNP</p>
                  </div>
                </div>
              )) : (
                [1, 2].map(i => (
                  <div key={i} className="aspect-square rounded-xl bg-surface-container-low animate-pulse border border-outline-variant/10"></div>
                ))
              )}
            </div>
          </div>

          {/* Referral Section */}
          <div className="col-span-2 bento-card bg-secondary-container/30 border border-outline-variant/10 rounded-xl p-8 flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-sm">
              <span className="material-symbols-outlined text-3xl text-primary">diversity_3</span>
            </div>
            <div>
              <h3 className="text-sm font-headline font-extrabold text-on-secondary-container uppercase tracking-widest">招待する</h3>
              <p className="text-xs text-on-secondary-container opacity-80 mt-1 font-medium">あなたの王国に、新しい仲間を迎え入れましょう。</p>
            </div>
            <button className="bg-primary text-on-primary rounded-full px-10 py-3 text-[10px] font-bold tracking-[0.2em] uppercase transition-all hover:scale-105 active:scale-95 shadow-md">
              家族を招待する (Invite Family)
            </button>
          </div>
        </div>
      </main>

      <Navigation activeTab="dashboard" />
    </div>
  );
};

export default Dashboard;
