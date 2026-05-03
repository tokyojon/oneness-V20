import React from 'react';
import Navigation from '../components/Navigation';

const FamilyView: React.FC = () => {
  return (
    <div className="bg-surface text-on-surface min-h-screen pb-32">
      {/* TopAppBar */}
      <header className="flex justify-between items-center px-8 py-4 w-full sticky top-0 z-50 bg-[#faf9f6]/70 backdrop-blur-[24px] border-b border-outline-variant/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden border border-outline-variant/30">
            <img alt="Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAiHhexRhjoeBERxUTG5lm-ZEBRqVqKeqwQmJajhZkfGj1yVbWiW-Bxy9WkmQR939sdviIpPedKzxOI69srGW3v5F07HwkZbR_PHtHeIs6kFneNfWlQmo7pC2Ykxj1Et7F1yUIgTVNMVc37MXy4drlJNJLk51E8iyt20yJCz03v0LDk8ufTWQBRr3mTZfYR3iQrCNOKi9mz2wB8far3jUsXVSRrKZUi3OKeSvfGHhYAodM1vgNTlarUO89qDD21aNkh7oH9iF5_ambv" />
          </div>
          <span className="text-xl font-bold tracking-tighter text-[#705b3e] font-headline uppercase">ワンネス キングダム (Oneness Kingdom)</span>
        </div>
        <button className="material-symbols-outlined p-2 rounded-full hover:bg-surface-container-high transition-all text-[#705b3e]">
          settings_heart
        </button>
      </header>

      <main className="max-w-6xl mx-auto px-6 pt-12">
        {/* Hero */}
        <section className="mb-16 text-center max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold text-primary mb-6 tracking-[-0.02em] leading-tight font-headline">
            神聖なつながり (Divine Connections)
          </h1>
          <p className="text-on-surface-variant text-lg leading-relaxed font-body font-medium">
            あなたのスピリチュアルな周波数と共鳴する魂を見つけましょう。共有されたアーキタイプと調和のとれた連携を通じて、あなたの天の家族を発見してください (Find souls who resonate with your spiritual frequency. Discover your celestial family through shared archetypes and harmonious alignment.)
          </p>
        </section>

        {/* Filter Chips */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button className="px-6 py-2 rounded-full bg-primary text-on-primary text-sm font-bold transition-all hover:scale-105 shadow-md">すべての魂 (All Souls)</button>
          {[
            { jp: '調和のみ', en: 'Harmonious Only' },
            { jp: '聖なる建築家', en: 'Sacred Architect' },
            { jp: 'ルナ・ミスティック', en: 'Lunar Mystic' }
          ].map(filter => (
            <button key={filter.en} className="px-6 py-2 rounded-full bg-white text-on-surface-variant text-sm font-bold border border-outline-variant/20 hover:bg-surface-container-high transition-all">
              {filter.jp} ({filter.en})
            </button>
          ))}
        </div>

        {/* Connections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="group bg-white rounded-lg p-8 transition-all duration-400 hover:scale-[1.02] border border-outline-variant/10 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-container/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-primary-container/20 transition-all"></div>
            <div className="flex flex-col items-center text-center">
              <div className="relative mb-6">
                <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-primary to-primary-container shadow-lg">
                  <div className="w-full h-full rounded-full overflow-hidden bg-surface border-2 border-white">
                    <img alt="User" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFWSJrs-1VC9cTnEEkY68RviKEDxYbwFbfKz3HrtZCJQ4DxYPsTsD7_G37qCQtqwxgz0sgxbLWYKn_W0qCtzDwG7kwYeViwX_Wq7EeovK9Eu7qUnORBVTEio0pUvzmL-UYB0yADzrG74XAFBPkdtUdzwVXMTl2j5DwYDkGMI-AhnyDg2VCXI3YIqOu9hdluwDzZ6cyoufh7Hsw3L7e1QHamweDC5lQibKayqnYUK2v6_M6SzLx2pHExD31erJJrIoWcI2ocjA-0tZY" />
                  </div>
                </div>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-primary text-on-primary text-[10px] px-3 py-1 rounded-full uppercase tracking-widest font-bold shadow-md">98% 一致 (98% Match)</div>
              </div>
              <h3 className="text-xl font-bold text-on-surface mb-1 font-headline">Kenji Sato</h3>
              <p className="text-sm text-on-surface-variant mb-6 italic opacity-80">"精神と形。その間に架け橋を築いています (Building bridges between spirit and form.)"</p>
              <div className="flex gap-2 mb-8">
                <span className="px-3 py-1 bg-surface-container-high rounded-full text-[10px] font-bold text-primary uppercase tracking-widest flex items-center gap-1 border border-outline-variant/10">
                  <span className="material-symbols-outlined text-xs">architecture</span> 聖なる建築家 (Sacred Architect)
                </span>
              </div>
              <button className="w-full py-4 rounded-xl bg-primary text-on-primary font-bold transition-all hover:bg-primary/95 shadow-md active:scale-95">
                つながりを提案する (Propose Connection)
              </button>
            </div>
          </div>

          {/* Card 2 */}
          <div className="group bg-white rounded-lg p-8 transition-all duration-400 hover:scale-[1.02] border border-outline-variant/10 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-tertiary-container/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-tertiary-container/20 transition-all"></div>
            <div className="flex flex-col items-center text-center">
              <div className="relative mb-6">
                <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-tertiary to-tertiary-container shadow-lg">
                  <div className="w-full h-full rounded-full overflow-hidden bg-surface border-2 border-white">
                    <img alt="User" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwkBAKF7b_f_I-BTywOnBcVolNGtvBOE0xHDQ0Dt1cV1BM-DVrUpQ22oegD-S-Z-9k11pCbHH2poXmKEk5Ol58WlKscshiEEx2lnHZOt3nGsCXxFUNCM4qaqoi-nPsys1Zx7HQ28yE19kAxiqU2U8QEzrqI_0shMiJu9HrEGRfTP827BrpBzl4QzCg7hDAAWwUJJLicAzl1EUOHCyipPIJOMvm1V4oR6dLCt0HbJ0Eu4FRttEQ6v9Q43sQH_aFdujxibrGaprq5i_X" />
                  </div>
                </div>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-tertiary text-on-primary text-[10px] px-3 py-1 rounded-full uppercase tracking-widest font-bold shadow-md">92% 一致 (92% Match)</div>
              </div>
              <h3 className="text-xl font-bold text-on-surface mb-1 font-headline">Aoi Tanaka</h3>
              <p className="text-sm text-on-surface-variant mb-6 italic opacity-80">"シャドウ・ワークを通じて光を導いています (Guiding light through the shadow work.)"</p>
              <div className="flex gap-2 mb-8">
                <span className="px-3 py-1 bg-surface-container-high rounded-full text-[10px] font-bold text-tertiary uppercase tracking-widest flex items-center gap-1 border border-outline-variant/10">
                  <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>dark_mode</span> ルナ・ミスティック (Lunar Mystic)
                </span>
              </div>
              <button className="w-full py-4 rounded-xl bg-surface-container text-on-surface font-bold border border-outline-variant/30 transition-all hover:bg-surface-container-high active:scale-95 shadow-sm">
                メッセージを送る (Send Message)
              </button>
            </div>
          </div>
        </div>

        {/* Kinship Circles */}
        <section className="mt-24 mb-12">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-bold text-on-background tracking-tight font-headline">親族サークル (Kinship Circles)</h2>
              <p className="text-on-surface-variant font-medium">あなたのバイブレーションに合ったコミュニティに参加しましょう (Join communities aligned with your vibration)</p>
            </div>
            <button className="text-primary font-bold flex items-center gap-2 hover:opacity-70 transition-opacity">
              すべてを見る (Explore all) <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative h-64 rounded-xl overflow-hidden group cursor-pointer shadow-lg">
              <img alt="Zen Garden" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRAj5VqPvDpn5UeUaOtK3W9xzNVlrcz3cUEgCVZZJXr-tUKTo4DY5ovyucMUHB8oAkGODLc7t9R55E_9FjHFtS6IygFShMH63o1qQlcrSvWrZYqtELac1qbsK_Nl1iMszlypxNgHMWq0SdlIlbhI-Cf7AaclASBS2aniSlzY7BZphdPhF17pTElDMbunfl8M0LPFBZuxXSzwEo73ExYbk51GcsnKEUTL5125uggnzJTsIRDseOWm9giOg9P7s2AUNnkVjkkgEj6KEw" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8">
                <span className="text-[10px] text-primary-fixed bg-white/20 backdrop-blur-md px-3 py-1 rounded-full uppercase tracking-widest font-bold mb-3 inline-block">240名のメンバー (240 Members)</span>
                <h4 className="text-2xl font-bold text-white font-headline">ゼン・コレクティブ (The Zen Collective)</h4>
                <p className="text-white/70 text-sm font-medium">京都でのマインドフルネスと茶の湯 (Mindfulness and tea ceremonies in Kyoto.)</p>
              </div>
            </div>
            <div className="relative h-64 rounded-xl overflow-hidden group cursor-pointer shadow-lg">
              <img alt="Mountain Mist" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJuTviECzhL0juMWyadCyvjwFB1BYopXTQwA6T4at23MgQL8SbkfNr2xCJeLIbsb_hek_wF77gGj9a4V5exVMs_W69JX63fjSCDTn_zOcQxq6VXxl4mnkxsEgYGhrw0Be7ZHMBGS0OfnmAqhCTg-vB2o50ON8mJOU6LAeuXB6Ywys86g0upAccw4DosFar8uP0wUxo0uusGJYLJvVfw6Yqftbk3waKyU7-KWtnXyDTHBFPLODezyEWaypzqC3XkLpEm9euy5RAelIL" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8">
                <span className="text-[10px] text-primary-fixed bg-white/20 backdrop-blur-md px-3 py-1 rounded-full uppercase tracking-widest font-bold mb-3 inline-block">1.2k名のメンバー (1.2k Members)</span>
                <h4 className="text-2xl font-bold text-white font-headline">イーサリアル・マウンテン (Ethereal Mountains)</h4>
                <p className="text-white/70 text-sm font-medium">スピリチュアルなトレッキングと森林浴 (Spiritual trekking and forest bathing.)</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Navigation activeTab="family" />
    </div>
  );
};

export default FamilyView;
