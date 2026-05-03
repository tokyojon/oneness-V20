import React, { useEffect, useState } from 'react';
import Navigation from '../components/Navigation';
import { createClient } from '../utils/supabase/client';
import type { MarketplaceItem } from '../types';

const Marketplace: React.FC = () => {
  const [items, setItems] = useState<MarketplaceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('全て');
  const supabase = createClient();

  useEffect(() => {
    async function fetchItems() {
      setLoading(true);
      let query = supabase.from('marketplace_items').select('*').eq('is_active', true);
      
      if (activeCategory !== '全て') {
        query = query.eq('category', activeCategory);
      }

      const { data, error } = await query;
      if (!error && data) {
        setItems(data);
      }
      setLoading(false);
    }
    fetchItems();
  }, [supabase, activeCategory]);

  return (
    <div className="bg-background text-on-surface font-body selection:bg-primary-container/30 min-h-screen pb-32">
      {/* TopAppBar */}
      <header className="flex justify-between items-center px-8 py-4 w-full sticky top-0 z-50 bg-[#faf9f6]/70 backdrop-blur-[24px] border-b border-outline-variant/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 overflow-hidden flex items-center justify-center">
            <span className="material-symbols-outlined text-primary text-xl">storefront</span>
          </div>
          <h1 className="text-xl font-extrabold tracking-tighter text-[#705b3e] font-headline uppercase">ワンネス キングダム (Oneness Kingdom)</h1>
        </div>
        <div className="flex items-center gap-4">
          <button className="material-symbols-outlined text-[#705b3e] hover:scale-110 transition-transform">settings_heart</button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 pt-8">
        {/* Hero Section */}
        <section className="mb-12 relative overflow-hidden rounded-2xl p-12 bg-white border border-outline-variant/10 shadow-sm">
          <div className="relative z-10 max-w-2xl">
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary opacity-60 mb-3 block">神聖な交換 (Divine Exchange)</span>
            <h2 className="text-4xl md:text-5xl font-extrabold font-headline text-on-surface tracking-tight leading-tight mb-6">
              マーケットプレイス
            </h2>
            <p className="text-on-surface-variant text-lg leading-relaxed mb-10 font-medium opacity-80">
              スキルやモノを共有し、恵みの経済を体験しましょう。あなたの才能は誰かの光になります。
            </p>
            {/* Segmented Control */}
            <div className="inline-flex bg-surface-container-low p-1.5 rounded-xl w-full max-w-sm shadow-inner border border-outline-variant/5">
              <button className="flex-1 bg-primary text-on-primary font-bold py-4 px-8 rounded-lg transition-all shadow-md text-xs uppercase tracking-widest">
                探す (Seek)
              </button>
              <button className="flex-1 text-on-surface-variant font-bold py-4 px-8 rounded-lg hover:bg-surface-container transition-all text-xs uppercase tracking-widest">
                提供する (Give)
              </button>
            </div>
          </div>
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>
        </section>

        {/* Categories */}
        <div className="flex items-center gap-4 mb-12 overflow-x-auto no-scrollbar pb-2">
          {['全て', 'ヒーリング', 'コーチング', 'アート・工芸', 'オーガニック食'].map((cat, i) => (
            <button 
              key={cat} 
              onClick={() => setActiveCategory(cat)}
              className={`flex items-center gap-3 px-8 py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest whitespace-nowrap transition-all border-2 ${activeCategory === cat ? 'bg-primary text-white border-primary shadow-lg' : 'bg-white text-on-surface-variant border-transparent hover:border-primary/20 shadow-sm'}`}
            >
              <span className="material-symbols-outlined text-base">
                {['auto_awesome', 'healing', 'lightbulb', 'local_florist', 'nutrition'][i]}
              </span>
              <span>{cat}</span>
            </button>
          ))}
        </div>

        {/* Boutique Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading ? (
            [1, 2, 3].map(i => (
              <div key={i} className="aspect-[4/5] bg-surface-container-low rounded-2xl animate-pulse border border-outline-variant/10"></div>
            ))
          ) : items.length > 0 ? (
            items.map((item) => (
              <div key={item.id} className="group bg-white rounded-2xl overflow-hidden transition-all duration-500 hover:translate-y-[-8px] hover:shadow-2xl border border-outline-variant/10 flex flex-col">
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src={item.image_url || "/placeholder.png"} />
                  <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-md px-4 py-1.5 rounded-full flex items-center gap-2 shadow-sm border border-white/40">
                    <span className="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                    <span className="text-[10px] font-bold text-on-surface uppercase tracking-widest">認証済み (Certified)</span>
                  </div>
                </div>
                <div className="p-8 flex-grow flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-extrabold font-headline text-on-surface uppercase tracking-tight">{item.name}</h3>
                    <div className="text-primary font-extrabold text-sm bg-primary/10 px-3 py-1 rounded-md">{item.price} WNP</div>
                  </div>
                  <p className="text-on-surface-variant text-sm leading-relaxed mb-8 font-medium opacity-80 flex-grow">
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between pt-6 border-t border-outline-variant/10">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-surface-container-low border border-outline-variant/10 shadow-inner overflow-hidden">
                         {/* Seller avatar placeholder */}
                        <img className="w-full h-full object-cover" src={`https://api.dicebear.com/7.x/initials/svg?seed=${item.seller_id}`} />
                      </div>
                      <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest opacity-70">出品者プロフィール (Seller Profile)</span>
                    </div>
                    <button className="text-primary text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 group-hover:gap-3 transition-all">
                      詳細 (Details) <span className="material-symbols-outlined text-base">arrow_forward</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-20 text-center">
              <span className="material-symbols-outlined text-6xl text-outline-variant/30 mb-4 block">inventory_2</span>
              <p className="text-on-surface-variant font-bold uppercase tracking-widest text-sm opacity-60">このカテゴリーにはまだアイテムがありません (No items found in this sanctuary category)</p>
            </div>
          )}
        </div>

        {/* Featured CTA */}
        <section className="mt-24 p-16 rounded-3xl bg-secondary-container/20 text-center max-w-4xl mx-auto shadow-sm border border-outline-variant/5">
          <div className="w-20 h-20 bg-white rounded-full mx-auto flex items-center justify-center text-primary shadow-xl mb-8">
            <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>spa</span>
          </div>
          <h2 className="text-4xl font-extrabold font-headline text-on-surface mb-6 uppercase tracking-tight">恵みの経済に参加する</h2>
          <p className="text-on-surface-variant mb-12 max-w-xl mx-auto text-lg leading-relaxed font-medium opacity-80">
            Oneness Kingdomのマーケットは、対価としての金銭ではなく、感謝と信頼の循環に基づいています。
          </p>
          <button className="bg-primary text-on-primary px-12 py-5 rounded-xl font-bold text-xs uppercase tracking-[0.2em] hover:scale-105 transition-all shadow-xl hover:shadow-primary/30">
            あなたの才能を提供する (Offer your talent)
          </button>
        </section>
      </main>

      <Navigation activeTab="marketplace" />
    </div>
  );
};

export default Marketplace;
