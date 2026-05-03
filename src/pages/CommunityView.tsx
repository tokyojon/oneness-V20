import React, { useEffect, useState } from 'react';
import Navigation from '../components/Navigation';
import { createClient } from '../utils/supabase/client';
import type { CommunityThread } from '../types';

const CommunityView: React.FC = () => {
  const [threads, setThreads] = useState<CommunityThread[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const supabase = createClient();

  useEffect(() => {
    async function fetchThreads() {
      setLoading(true);
      let query = supabase.from('community_threads').select('*').order('created_at', { ascending: false });
      
      if (activeCategory !== 'All') {
        query = query.eq('category', activeCategory);
      }

      const { data, error } = await query;
      if (!error && data) {
        setThreads(data);
      }
      setLoading(false);
    }
    fetchThreads();
  }, [supabase, activeCategory]);

  return (
    <div className="bg-surface text-on-surface font-body selection:bg-primary-container selection:text-on-primary-container min-h-screen pb-32">
      {/* TopAppBar */}
      <header className="flex justify-between items-center px-8 py-4 w-full sticky top-0 z-50 bg-[#faf9f6]/70 backdrop-blur-[24px] border-b border-outline-variant/10">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shadow-inner">
            <span className="material-symbols-outlined text-xl">diversity_3</span>
          </div>
          <span className="text-xl font-extrabold tracking-tighter text-[#705b3e] font-headline uppercase">ワンネス キングダム (Oneness Kingdom)</span>
        </div>
        <button className="w-10 h-10 flex items-center justify-center text-[#705b3e] hover:scale-110 transition-transform">
          <span className="material-symbols-outlined">settings_heart</span>
        </button>
      </header>

      <main className="max-w-7xl mx-auto px-6">
        {/* Hero Section */}
        <section className="mt-8 mb-16 relative h-[450px] w-full rounded-3xl overflow-hidden shadow-2xl group border-4 border-white">
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 transition-opacity duration-1000 group-hover:opacity-90"></div>
          <img alt="Community Banner" className="w-full h-full object-cover transition-transform duration-10000 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrUgJ3P9hFfOBAQfdeSsZ4gzyM_C7yb7iMGBSZnU_6sBB51CXP6ni-jzw3CoAyq2hjGK378T1veyDiKoxoQ4LTvhlu8uZYGW4FfK4urLLVTatuPUtdRTTXfSfozrsECFJyol0ldNRLgaM2kfNIxMw_k8iaLrlpg2MKEB8Z82qdHn4iov2CWL7s3M5ffPRHRKKycmCkneAN79bPHI6JLYcE_-HQRygYIgOnAB2a3BhdcRaL38o63M8rv1oLIYPRZcFCXDXtBH--49f9" />
          <div className="absolute bottom-16 left-16 z-20 max-w-2xl space-y-6">
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary-fixed shadow-sm">タウンホール広場 (Town Hall Square)</span>
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-white font-headline leading-[1.1] uppercase">
              市民の調和と<br/>集団的成長 (Civic Harmony & Collective Growth)
            </h1>
            <p className="text-white/80 text-lg font-medium tracking-wide max-w-md">穏やかな対話と共創の場へようこそ。</p>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-3 space-y-10">
            <div>
              <h2 className="text-[10px] font-bold tracking-[0.3em] text-on-surface-variant uppercase mb-6 font-headline opacity-60">カテゴリー (Categories)</h2>
              <nav className="space-y-2">
                {[
                  { icon: 'waves', label: 'マインドフルネス (Mindfulness)', key: 'Mindfulness' },
                  { icon: 'eco', label: 'サステナブル (Sustainable)', key: 'Sustainable' },
                  { icon: 'architecture', label: 'シビックデザイン (Civic Design)', key: 'Civic' },
                  { icon: 'palette', label: 'アート＆カルチャー (Art & Culture)', key: 'Art' },
                ].map((cat) => (
                  <button 
                    key={cat.key} 
                    onClick={() => setActiveCategory(cat.key === activeCategory ? 'All' : cat.key)}
                    className={`w-full flex items-center justify-between gap-3 px-6 py-4 rounded-xl text-left transition-all border-2 ${activeCategory === cat.key ? 'bg-primary text-white border-primary shadow-lg scale-[1.05]' : 'bg-white text-on-surface-variant border-transparent hover:bg-surface-container-low shadow-sm'}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-lg">{cat.icon}</span>
                      <span className="text-xs font-bold uppercase tracking-widest">{cat.label}</span>
                    </div>
                    {activeCategory === cat.key && <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></div>}
                  </button>
                ))}
              </nav>
            </div>
            
            <div className="bg-white p-8 rounded-2xl border border-outline-variant/10 shadow-sm relative overflow-hidden group">
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative z-10">
                 <div className="flex items-center gap-3 mb-4 text-primary">
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
                  <h3 className="font-extrabold text-[10px] uppercase tracking-widest">AIガバンス (AI Governance)</h3>
                </div>
                <p className="text-xs text-on-surface-variant leading-loose font-medium opacity-80">
                  当コミュニティは AI 技術により常に健全性が保たれています。すべての活動は透明性を持って管理されます。
                </p>
              </div>
            </div>
          </aside>

          {/* Discussion Hub */}
          <div className="lg:col-span-9 space-y-16">
            <section>
              <div className="flex items-center justify-between mb-10">
                <div className="space-y-1">
                  <h2 className="text-4xl font-extrabold font-headline tracking-tighter text-on-surface uppercase">タウンホール・ハブ (Town Hall Hub)</h2>
                  <p className="text-xs text-on-surface-variant font-medium uppercase tracking-[0.2em] opacity-60">アクティブな議論 (Active Discussions)</p>
                </div>
                <button className="text-primary font-bold text-[10px] uppercase tracking-widest hover:underline px-4 py-2 bg-primary/5 rounded-lg">タイムラインを表示 (View Timeline)</button>
              </div>
              
              <div className="space-y-6">
                {loading ? (
                  [1, 2].map(i => (
                    <div key={i} className="h-32 bg-surface-container-low rounded-2xl animate-pulse border border-outline-variant/10"></div>
                  ))
                ) : threads.length > 0 ? (
                  threads.map(thread => (
                    <div key={thread.id} className="group bg-white p-8 rounded-2xl border border-outline-variant/10 hover:border-primary/30 hover:shadow-xl transition-all cursor-pointer flex items-start gap-8">
                      <div className="w-14 h-14 rounded-2xl bg-surface-container-low flex-shrink-0 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-inner">
                        <span className="material-symbols-outlined text-2xl">forum</span>
                      </div>
                      <div className="flex-grow space-y-3">
                        <div className="flex items-center gap-3">
                          <span className="text-[9px] uppercase tracking-[0.2em] font-extrabold text-primary px-3 py-1 bg-primary/10 rounded-md">新しい提案 (New Proposal)</span>
                          <span className="text-[10px] font-bold text-on-surface-variant opacity-50 uppercase tracking-widest">{new Date(thread.created_at).toLocaleDateString()} • {thread.category}</span>
                        </div>
                        <h4 className="text-xl font-extrabold text-on-surface group-hover:text-primary transition-colors">{thread.title}</h4>
                        <div className="flex items-center gap-6 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">
                          <span className="flex items-center gap-2"><span className="material-symbols-outlined text-base">comment</span> 42件の返信 (42 Replies)</span>
                          <span className="flex items-center gap-2"><span className="material-symbols-outlined text-base">favorite</span> 128件の共鳴 (128 Resonances)</span>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-20 border-2 border-dashed border-outline-variant/20 rounded-3xl">
                     <span className="material-symbols-outlined text-5xl opacity-20 mb-4 block">chat_bubble_outline</span>
                     <p className="text-on-surface-variant font-bold uppercase tracking-widest text-xs opacity-50">このセクターにはまだ議論がありません (No discussions yet in this sector)</p>
                  </div>
                )}
              </div>
            </section>

            {/* Sacred Events */}
            <section>
              <div className="flex items-center justify-between mb-10">
                <div className="space-y-1">
                  <h2 className="text-4xl font-extrabold font-headline tracking-tighter text-on-surface uppercase">聖なるイベント (Sacred Events)</h2>
                  <p className="text-xs text-on-surface-variant font-medium uppercase tracking-[0.2em] opacity-60">集団的体験 (Collective Experiences)</p>
                </div>
                <button className="flex items-center gap-2 px-8 py-3.5 rounded-xl bg-primary text-white font-bold text-[10px] uppercase tracking-widest hover:scale-105 transition-all shadow-xl shadow-primary/20">
                  <span className="material-symbols-outlined text-sm">add</span>
                  <span>プランを提案する (Propose Plan)</span>
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {/* Event Cards (Hardcoded as visual samples for now) */}
                <div className="group cursor-pointer">
                  <div className="relative rounded-3xl overflow-hidden bg-white shadow-sm hover:shadow-2xl transition-all border border-outline-variant/10">
                    <div className="aspect-[16/10] overflow-hidden">
                      <img alt="Yoga Event" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmqb1hSeuExYGbgHZp4mJFWAVYBO8a-rKlu-gvX8r3dMTQFJHunFFyOOPuge8axsaYDUarxFgjbXD0eAFTD-R6s6sSFwmiracHaQQLcFltWmUAb4nAxazbHx0YsRa0N7WEcWdERlfOE-oAXMZjzW-YZWzizeaBm1AKpEu93JpeYaEaq-OhtXTa-m8Y_mP3Tr_yZ-ufY7e8GEZojphgJB_69ftpoyovlNbyQjcleopyaxXI5peIDQo0Nj5GnGlT0CrC68Tz4Yn_V-DW" />
                    </div>
                    <div className="p-8 space-y-4">
                      <span className="text-[10px] font-extrabold text-primary uppercase tracking-[0.2em] block">10月12日 • 日の出の儀式 (Oct 12 • Sunrise Ritual)</span>
                      <h4 className="text-2xl font-extrabold font-headline text-on-surface uppercase tracking-tight">日の出の瞑想とヨガセッション</h4>
                      <p className="text-sm text-on-surface-variant leading-relaxed font-medium opacity-70">心身を整え、新しい一日を共に迎える神聖な時間です。</p>
                    </div>
                  </div>
                </div>
                <div className="group cursor-pointer translate-y-8">
                  <div className="relative rounded-3xl overflow-hidden bg-white shadow-sm hover:shadow-2xl transition-all border border-outline-variant/10">
                    <div className="aspect-[16/10] overflow-hidden">
                      <img alt="Garden Event" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAUQ9vyLKCvo86z1uzNL1HMxT0UMLG-hx9ZK0kQl2r5U8Z74bb1WA4Uj3WAkY-ONpqBc4_yCUMurnGyuojQyEzejUQZNNbrECIB2RO2GYygvg2dr_yDWMLkUkkC6TedjkuJ_MT95GNmaV1JTn7EqnPQoEd3dtPYjV4qLE63a8Ue1IWmZoJXopCfIuSpQC_w6gY0YgVtfNevpBw8cwPRaJAS-L8X6pym7T2vBkZ_TehjjH_2SmkNa34f8Cly0b4w6RtYYVY_BUtEPjf" />
                    </div>
                    <div className="p-8 space-y-4">
                      <span className="text-[10px] font-extrabold text-primary uppercase tracking-[0.2em] block">10月15日 • 中秋の名月 (Oct 15 • Harvest Moon)</span>
                      <h4 className="text-2xl font-extrabold font-headline text-on-surface uppercase tracking-tight">コミュニティガーデン収穫祭</h4>
                      <p className="text-sm text-on-surface-variant leading-relaxed font-medium opacity-70">共に育てた恵みを分かち合い、大地の豊かさに感謝します。</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Navigation activeTab="community" />
    </div>
  );
};

export default CommunityView;
