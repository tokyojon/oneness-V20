import React from 'react';
import Navigation from '../components/Navigation';

const OnenessSystem: React.FC = () => {
  return (
    <div className="bg-surface text-on-surface antialiased min-h-screen pb-32">
      {/* TopAppBar */}
      <header className="flex justify-between items-center px-8 py-4 w-full sticky top-0 z-50 bg-[#faf9f6]/70 backdrop-blur-[24px] border-b border-outline-variant/10">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-primary-container overflow-hidden">
            <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPbzgdXKvHY4fUrA1Pqm0sg9Mo-SObJVMfz1HTIMC2z4EdJ5qi9Dv0JQafvauZ1qc7lm77GmpBbgMUYDacsWq4mtZbEu1-80vlXZRzVV7TgXQEpHBESGyBHAmQd6P258Y75ojAKlhN84cRYA6HEompP0MvITPicbAdNhYtD1V0FI10QaWjAjX9G4umw2Vb1TEGXdr7LYLNYFU17c3GwYcBAd1ZhhIj9QnE8Ua6R3ZY7b0RVPpn9VW1IGSvLybeFVBGXCdj_sfXZc2z" />
          </div>
          <h1 className="text-xl font-bold tracking-tighter text-primary font-headline uppercase">ワンネス キングダム (Oneness Kingdom)</h1>
        </div>
        <div className="flex items-center gap-6">
          <nav className="hidden md:flex gap-8 text-[#705b3e] font-semibold">
            <span className="hover:opacity-70 cursor-pointer">ハブ (Hub)</span>
            <span className="hover:opacity-70 cursor-pointer">ガバナンス (Governance)</span>
          </nav>
          <button className="material-symbols-outlined text-primary hover:scale-110 transition-transform">settings_heart</button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12 space-y-20">
        {/* Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <span className="px-4 py-1.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-sm font-semibold tracking-wider uppercase">ワンネス・システム (Oneness System)</span>
            <h2 className="text-5xl md:text-6xl font-extrabold tracking-[-0.04em] leading-[1.1] text-on-surface font-headline">システム概要</h2>
            <p className="text-xl text-on-surface-variant leading-relaxed max-w-xl">
              Oneness Kingdomの根幹を支える統治システム。徳（Honor Points）を積み、世界平和通貨（WNP）の循環を支えることで、王国の秩序と繁栄が保たれます。
            </p>
            <div className="flex gap-4">
              <button className="px-8 py-4 rounded-xl bg-primary text-on-primary font-bold hover:scale-[1.05] transition-all shadow-lg">ボーナスを請求する</button>
              <button className="px-8 py-4 rounded-xl border border-outline-variant/30 text-primary font-bold hover:bg-surface-container-low transition-all">詳細ガイド</button>
            </div>
          </div>
          <div className="relative group">
            <div className="absolute inset-0 bg-primary-container/20 rounded-[3rem] blur-3xl"></div>
            <div className="relative bg-surface-container-low rounded-[3rem] p-10 border border-outline-variant/10 shadow-sm overflow-hidden h-[400px] flex flex-col justify-center items-center text-center">
              <img className="absolute inset-0 w-full h-full object-cover opacity-10" src="https://lh3.googleusercontent.com/aida-public/AB6AXuChI1I6ftZvB3KddZJpj-HBmEXVjPyLWMnopIviFUv2QplCIcbo0H_stymL0kA3YsdAbxUJVpINE8eW-oZKad6waq2b-Z4opGZw8gS-Jwqav44nemJ96UdgT5xCZ0wcqI_BrW_jrBqI1LizBxG338ufJ_jN_zcJG1X6fvlHmXpyKI_YBetW4DT9DwMa3MpgZIRCcMlPC-CfsfdRHTuHgOfo7M3Lgr9QCAdqJcV2aTVzqqyS3W5XCdIQB0VxqiFFatW_hTxPIWfA__HN" />
              <div className="relative z-10 space-y-4">
                <div className="w-24 h-24 mx-auto rounded-full bg-surface-container-highest flex items-center justify-center mb-6 shadow-md">
                  <span className="material-symbols-outlined text-5xl text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>account_balance</span>
                </div>
                <h3 className="text-3xl font-bold text-primary font-headline">審判の塔</h3>
                <p className="text-on-surface-variant italic font-medium tracking-widest">審判の塔 (JUDGMENT TOWER)</p>
                <p className="max-w-xs mx-auto text-sm text-outline">公平なる判断と徳の蓄積が行われる場所。あなたの行動はすべて、ここでの評価へと繋がります。</p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <div className="md:col-span-2 bg-white rounded-lg p-8 flex items-center justify-between shadow-sm border border-outline-variant/10">
            <div className="space-y-4">
              <h4 className="text-lg font-bold text-on-surface font-headline">現在の徳 (HP)</h4>
              <p className="text-4xl font-extrabold text-primary font-headline">1,240 <span className="text-base font-normal text-outline">pts</span></p>
              <div className="flex gap-2">
                <span className="material-symbols-outlined text-primary text-sm">trending_up</span>
                <span className="text-xs font-medium text-primary">+12% 前回の満月から (+12% Since last full moon)</span>
              </div>
            </div>
            <div className="relative w-32 h-32">
              <svg className="w-full h-full transform -rotate-90">
                <circle className="text-surface-container" cx="64" cy="64" fill="transparent" r="58" stroke="currentColor" strokeWidth="8"></circle>
                <circle className="text-primary-container" cx="64" cy="64" fill="transparent" r="58" stroke="currentColor" strokeDasharray="364.4" strokeDashoffset="91.1" strokeWidth="8"></circle>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-3xl">spa</span>
              </div>
            </div>
          </div>
          <div className="bg-primary rounded-lg p-8 text-on-primary shadow-xl flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <span className="material-symbols-outlined text-3xl">token</span>
              <span className="text-[10px] opacity-70 uppercase tracking-[0.2em] font-bold">WNP通貨 (WNP Currency)</span>
            </div>
            <div className="mt-8">
              <p className="text-xs opacity-80 uppercase tracking-widest mb-1">ウォレット残高 (Wallet Balance)</p>
              <p className="text-3xl font-bold font-headline">8,500.25</p>
            </div>
          </div>
          <div className="bg-surface-container-high rounded-lg p-8 flex flex-col items-center justify-center text-center space-y-3 border border-outline-variant/10">
            <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center border-4 border-primary-fixed">
              <span className="material-symbols-outlined text-primary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>workspace_premium</span>
            </div>
            <p className="font-bold text-on-surface">ガーディアン・ランク (Guardian Rank)</p>
            <p className="text-xs text-on-surface-variant font-medium">次のランク: 聖者層 (Saint Tier) (2,000 HP)</p>
          </div>
        </section>

        {/* Reviews Section */}
        <section className="space-y-8">
          <div className="flex justify-between items-end">
            <div>
              <h3 className="text-3xl font-bold text-on-surface font-headline">待機中のレビュー案件</h3>
              <p className="text-on-surface-variant mt-2 font-medium">コミュニティの品質維持のため、あなたの公正な判断が必要です。</p>
            </div>
            <button className="text-primary font-bold flex items-center gap-2 hover:underline">
              すべてを見る <span className="material-symbols-outlined">arrow_right_alt</span>
            </button>
          </div>
          <div className="space-y-4">
            {[1, 2].map((i) => (
              <div key={i} className="group bg-surface-container-low hover:bg-white rounded-lg p-6 flex flex-col md:flex-row items-center gap-6 transition-all duration-400 border border-transparent hover:border-primary/20 shadow-sm">
                <div className="w-16 h-16 rounded-xl bg-surface-container-highest flex items-center justify-center overflow-hidden shadow-inner">
                  <img className="w-full h-full object-cover" src={`https://lh3.googleusercontent.com/aida-public/AB6AXuDRBEAlsfC-pnoxHMFa1Xw766Ep3Clf3hMS_VxBWSFZBkpn5GeMM9wC0-U5yHgcExdmPmtC3NVnj2DcMGBnmvoLB8ljRWfkOw5FE67jf3K7iHYPYVI6QxTt_wvj3qun4j2CHEh3_gFm12mTsSoha2wiWhkM9kIdkn2enscmfYOY5-iKvGbOMTpFU-X7dBCtTFHpVc51QHT2TF7OkqOaR1O5GMwvdTbzIgA-xLYPvRrh7M9gOMocC7aTDtF4pbtLd1sqmBexO_EW7BKl`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-[10px] font-bold text-outline-variant uppercase tracking-widest">案件 #882{i} (Case #882)</span>
                    <span className="w-1 h-1 rounded-full bg-outline-variant"></span>
                    <span className="text-[10px] font-bold text-tertiary uppercase tracking-widest">{i === 1 ? '偏見の報告 (Reported for Bias)' : '著作権の申し立て (Copyright Claim)'}</span>
                  </div>
                  <h4 className="text-lg font-bold text-on-surface font-headline">{i === 1 ? '「調和の鐘」イベントに関する不適切な記述の再評価' : 'デジタル聖域の聖典画像の使用権限確認'}</h4>
                  <p className="text-sm text-on-surface-variant line-clamp-1 opacity-80">{i === 1 ? 'この投稿は地域コミュニティの平和的交流を損なう表現が含まれているとの報告がありました...' : '公式ガイドラインに基づく神殿アセットの使用が認められているか確認が必要です。'}</p>
                </div>
                <div className="flex gap-3 w-full md:w-auto">
                  <button className="flex-1 md:flex-none px-6 py-2.5 rounded-lg bg-surface-container-highest text-on-surface font-semibold text-sm hover:bg-outline-variant/30 transition-all">破棄</button>
                  <button className="flex-1 md:flex-none px-6 py-2.5 rounded-lg bg-primary text-on-primary font-semibold text-sm shadow-lg hover:scale-[1.05] transition-all">レビュー開始</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Navigation activeTab="system" />
    </div>
  );
};

export default OnenessSystem;
