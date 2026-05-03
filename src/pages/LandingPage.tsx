import React from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="font-body text-on-surface selection:bg-primary-container selection:text-on-primary-container">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-[#faf9f6]/70 dark:bg-[#1a1c1a]/70 backdrop-blur-xl flex justify-between items-center px-6 py-4 md:px-8">
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-[#705b3e] cursor-pointer">menu</span>
          <h1 className="text-xl font-bold tracking-tighter text-[#705b3e] dark:text-[#d4b996] font-headline">ワンネス キングダム (ONENESS KINGDOM)</h1>
        </div>
        <button 
          onClick={() => navigate('/auth')}
          className="bg-primary text-on-primary px-5 py-2 rounded-full text-sm font-medium hover:scale-105 transition-transform duration-400 ease-in-out"
        >
          コミュニティに参加する (Join Community)
        </button>
      </header>

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[751px] flex flex-col justify-center items-center px-6 text-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              alt="Ethereal landscape" 
              className="w-full h-full object-cover opacity-20 scale-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXyUwipXepuDEL2xsDlyq0Kq8h46ZU19-9-L4IeXMN-RdFZLrdl2PWx3B4y6eIPrkKiU1JTkPyilYA_5qO83nmFxR8aPQE8r4vZT-IpSSi4RDJsvuStTUL7DtdAJn2cqW9NTqa3O2uL5JJ4gqib05A2-oXEgVbI1bzRCmoJcOIQz43iul8jmyjcH-M56diNm02L9xSkxP-nlBPMzCwG3MOkEiaAFJVQp9nKpnhp0SCXZjkbdhnc4JgJUZifLaHiqzi2uk1MIhPD2TA"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/50 to-surface"></div>
          </div>
          <div className="relative z-10 max-w-2xl">
            <h2 className="font-headline text-4xl md:text-6xl font-bold text-primary tracking-tight leading-tight mb-6">
              ワンネス キングダムへようこそ
            </h2>
            <p className="text-on-surface-variant text-lg md:text-xl leading-relaxed mb-10 max-w-lg mx-auto">
              愛と調和に基づく新しい時代のメタソーシャルプラットフォーム。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => navigate('/auth')}
                className="bg-primary text-on-primary px-8 py-4 rounded-xl font-semibold text-lg shadow-sm hover:scale-105 transition-transform duration-400"
              >
                今すぐ始める
              </button>
              <button 
                onClick={() => navigate('/learn-more')}
                className="bg-surface-container-lowest text-primary px-8 py-4 rounded-xl font-semibold text-lg border border-outline-variant/20 hover:bg-surface-container-low transition-colors"
              >
                詳しく見る
              </button>
            </div>
          </div>
        </section>

        {/* Core Values Section */}
        <section className="py-24 px-6 bg-surface-container-low">
          <div className="max-w-4xl mx-auto">
            <h3 className="font-headline text-2xl md:text-3xl font-bold text-primary mb-12 text-center">
              Oneness Kingdomは、ユニークな特徴と核となる価値観に基づいて構築されています。
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Value 1 */}
              <div className="bg-surface-container-lowest p-8 rounded-lg transition-all hover:translate-y-[-4px]">
                <span className="material-symbols-outlined text-4xl text-primary-container mb-4" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                <h4 className="text-xl font-bold text-primary mb-2">愛 (Love)</h4>
                <p className="text-on-surface-variant leading-relaxed">全ての生命を尊び、無条件の受容を通じてつながりを深めます。</p>
              </div>
              {/* Value 2 */}
              <div className="bg-surface-container-lowest p-8 rounded-lg transition-all hover:translate-y-[-4px]">
                <span className="material-symbols-outlined text-4xl text-primary-container mb-4" style={{ fontVariationSettings: "'FILL' 1" }}>spa</span>
                <h4 className="text-xl font-bold text-primary mb-2">平和 (Peace)</h4>
                <p className="text-on-surface-variant leading-relaxed">内なる静寂から始まり、世界に広がる安らぎの空間を提供します。</p>
              </div>
              {/* Value 3 */}
              <div className="bg-surface-container-lowest p-8 rounded-lg transition-all hover:translate-y-[-4px]">
                <span className="material-symbols-outlined text-4xl text-primary-container mb-4" style={{ fontVariationSettings: "'FILL' 1" }}>diversity_1</span>
                <h4 className="text-xl font-bold text-primary mb-2">調和 (Harmony)</h4>
                <p className="text-on-surface-variant leading-relaxed">個の多様性を認め合い、全体としての美しい旋律を奏でます。</p>
              </div>
              {/* Value 4 */}
              <div className="bg-surface-container-lowest p-8 rounded-lg transition-all hover:translate-y-[-4px]">
                <span className="material-symbols-outlined text-4xl text-primary-container mb-4" style={{ fontVariationSettings: "'FILL' 1" }}>volunteer_activism</span>
                <h4 className="text-xl font-bold text-primary mb-2">貢献 (Contribution)</h4>
                <p className="text-on-surface-variant leading-relaxed">自己の才能を分かち合い、共に成長する喜びを大切にします。</p>
              </div>
            </div>
          </div>
        </section>

        {/* Soul Archetypes Section */}
        <section className="py-24 px-6 overflow-hidden">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
              <div className="max-w-xl">
                <h3 className="font-headline text-3xl md:text-5xl font-extrabold text-primary tracking-tight mb-4">
                  ソウル・アーキタイプ
                </h3>
                <p className="text-on-surface-variant text-lg">
                  あなたの魂の本質を解き明かし、共鳴する仲間と出会うためのスピリチュアル・マップ。
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 relative group overflow-hidden rounded-lg aspect-[16/9] md:aspect-auto h-[400px]">
                  <img 
                    alt="Mystic Archetype" 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuACZhnluH1NuXJhRBQvQD5IwxIZgRk5yGGG6YpWEB9PGZ_-XLkE1Ggi-pgh4d8VbJJIY5ImV0kiiUh1lKBNIeWDimSYOGAe9EBlxLxgWBf6uT8XkULQBpUthiDezEKkDpCpgsXadJeP_7BvxUpafkLRv_smKjl9AuNops0hnaDkyOlBrNlj87Rc7pUeU9klsNTrM20RPRnbKACvxbfyPpeGZJaGAqqXw18zy4EyNViDndVZeO8JRy8p7XdJwJ_6kafbmagQt41EWH9j"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-0 left-0 p-8">
                    <span className="bg-primary-container/20 backdrop-blur-md text-primary-fixed border border-primary-container/30 px-3 py-1 rounded-full text-xs font-bold tracking-widest mb-4 inline-block">ビジョナリー (VISIONARY)</span>
                    <h4 className="text-white text-3xl font-bold mb-2 font-headline">予見者</h4>
                    <p className="text-surface-container-highest text-sm max-w-sm">未来の可能性を視覚化し、新たな道を切り拓く魂の導き手。</p>
                  </div>
                </div>
                <div className="bg-primary text-on-primary p-8 rounded-lg flex flex-col justify-between">
                  <span className="material-symbols-outlined text-5xl opacity-50" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                  <div>
                    <h4 className="text-2xl font-bold mb-2 font-headline">治癒者</h4>
                    <p className="text-on-primary/80 text-sm">慈愛のエネルギーで心と体を整え、周囲に安らぎをもたらす癒しの存在。</p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-surface-container p-8 rounded-lg flex items-center gap-6">
                  <div className="w-20 h-20 bg-primary-container/20 rounded-full flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-primary text-3xl">psychology</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-primary mb-1">賢者</h4>
                    <p className="text-on-surface-variant text-sm">古の知恵を現代に翻訳し、真理を探求し続ける知識の守護者。</p>
                  </div>
                </div>
                <div className="bg-surface-container p-8 rounded-lg flex items-center gap-6">
                  <div className="w-20 h-20 bg-primary-container/20 rounded-full flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-primary text-3xl">brush</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-primary mb-1">表現者</h4>
                    <p className="text-on-surface-variant text-sm">宇宙のインスピレーションを芸術や言葉で具現化する創造の担い手。</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3 Steps Section */}
        <section className="py-24 px-6 bg-surface-container-lowest">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-16">
              簡単3つのステップで、Oneness Kingdomのメンバーになりましょう。
            </h3>
            <div className="flex flex-col md:flex-row gap-12 items-start text-left">
              <div className="flex-1 relative">
                <div className="text-5xl font-black text-primary/10 mb-4 font-headline">01</div>
                <h4 className="text-xl font-bold text-primary mb-3">プロフィール作成</h4>
                <p className="text-on-surface-variant">あなたの現在のマインドセットや興味を入力し、パーソナライズされた体験を準備します。</p>
              </div>
              <div className="flex-1 relative">
                <div className="text-5xl font-black text-primary/10 mb-4 font-headline">02</div>
                <h4 className="text-xl font-bold text-primary mb-3">診断を受ける</h4>
                <p className="text-on-surface-variant">独自のアルゴリズムによる「ソウル・アーキタイプ診断」を行い、あなたの本質を特定します。</p>
              </div>
              <div className="flex-1 relative">
                <div className="text-5xl font-black text-primary/10 mb-4 font-headline">03</div>
                <h4 className="text-xl font-bold text-primary mb-3">共創を開始する</h4>
                <p className="text-on-surface-variant">同じ目的を持つ仲間とつながり、新しいプロジェクトや学びをスタートさせましょう。</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-6">
          <div className="max-w-5xl mx-auto bg-primary rounded-lg p-10 md:p-20 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-container/20 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary-container/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>
            <div className="relative z-10">
              <h3 className="font-headline text-3xl md:text-5xl font-bold text-on-primary mb-8 leading-tight">
                私たちの共同創造に参加する。
              </h3>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button 
                  onClick={() => navigate('/auth')}
                  className="bg-on-primary text-primary px-10 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-transform duration-400"
                >
                  今すぐ登録
                </button>
                <button className="text-on-primary border border-on-primary/30 px-10 py-4 rounded-xl font-bold text-lg hover:bg-on-primary/10 transition-colors">
                  詳しく見る
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#f4f3f1] dark:bg-[#1a1c1a] w-full py-12 px-8 flex flex-col md:flex-row justify-between items-center max-w-full">
        <div className="mb-8 md:mb-0">
          <p className="font-bold text-[#705b3e] text-lg mb-2 font-headline">ワンネス キングダム (ONENESS KINGDOM)</p>
          <p className="font-body text-sm tracking-wide text-[#4d463c] opacity-70">
            © 2024 ワンネス キングダム (Oneness Kingdom). エターナル・サンクチュアリ (The Ethereal Sanctuary).
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-8 font-body text-sm tracking-wide">
          <a className="text-[#4d463c] opacity-70 hover:text-[#705b3e] hover:underline transition-all" href="#">プライバシー (Privacy)</a>
          <a className="text-[#4d463c] opacity-70 hover:text-[#705b3e] hover:underline transition-all" href="#">利用規約 (Terms of Essence)</a>
          <a className="text-[#4d463c] opacity-70 hover:text-[#705b3e] hover:underline transition-all" href="#">お問い合わせ (Contact Sanctuary)</a>
        </div>
      </footer>

      {/* Sanctuary Bar (Floating Nav) */}
      <nav className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm glass-nav bg-white/60 rounded-xl px-6 py-3 flex justify-between items-center z-[60] shadow-xl shadow-on-surface/5">
        <div className="flex flex-col items-center gap-1 bg-[#d4b996]/10 text-[#705b3e] font-bold rounded-xl px-4 py-1">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>self_improvement</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-[#4d463c] opacity-70">
          <span className="material-symbols-outlined">auto_awesome</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-[#4d463c] opacity-70">
          <span className="material-symbols-outlined">auto_stories</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-[#4d463c] opacity-70">
          <span className="material-symbols-outlined" onClick={() => navigate('/auth')}>app_registration</span>
        </div>
      </nav>
    </div>
  );
};

export default LandingPage;
