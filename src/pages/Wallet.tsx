import React from 'react';
import Navigation from '../components/Navigation';

const Wallet: React.FC = () => {
  return (
    <div className="bg-surface font-body text-on-surface antialiased min-h-screen pb-32">
      {/* TopAppBar */}
      <header className="bg-[#faf9f6]/70 dark:bg-[#1a1c1a]/70 backdrop-blur-[24px] flex justify-between items-center px-8 py-4 w-full sticky top-0 z-50 border-b border-outline-variant/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-surface-container-high overflow-hidden">
            <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAVjebfRRGhkYcmVWBhWA_CLkKUWF9_ySmzJzRtUW-aBDguvfuNVLchf4nWPhn7EE58VvrlVj4azN0YpLBLWC49Sz70tZqa83bOnXkYdepuf6GcqP715tTfKVzIZrR-jHlbeARf1UQshpajZ84b59wfJE4LHqrHEi2odbBXXnxd9PmkAt-AhwgIJpGpmCgqH7udMUpttAlUTcetmSgy0WrexwDPCkWaogSKgWCkkEba3cuByfCz_t_Dj7EhjjgNHZN6-qqCHn71O8Ik" />
          </div>
          <h1 className="text-xl font-bold tracking-tighter text-[#705b3e] font-headline uppercase">ワンネス キングダム (Oneness Kingdom)</h1>
        </div>
        <div className="flex items-center gap-6">
          <span className="text-[#705b3e] font-semibold font-headline">ウォレット & 取引 (Wallet & Trade)</span>
          <button className="text-[#4d463c] hover:scale-110 transition-transform">
            <span className="material-symbols-outlined">settings_heart</span>
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 pt-12">
        {/* Balance Section */}
        <section className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <p className="text-on-surface-variant font-label tracking-widest text-xs mb-4 uppercase">現在の残高 (Current Balance) (WNP)</p>
              <h2 className="text-6xl md:text-8xl font-extrabold font-headline tracking-tighter text-primary flex items-baseline gap-4">
                1,280.00 <span className="text-2xl font-semibold tracking-normal text-primary-container">WNP</span>
              </h2>
              <div className="mt-8 flex flex-wrap gap-4">
                <button className="bg-gradient-to-br from-[#705b3e] to-[#d4b996] px-8 py-4 rounded-xl text-on-primary font-semibold flex items-center gap-3 hover:scale-[1.05] transition-all shadow-lg">
                  <span className="material-symbols-outlined">add_circle</span>
                  <span>WNPを購入する (Buy WNP)</span>
                </button>
                <button className="bg-surface-container-lowest px-8 py-4 rounded-xl text-primary font-semibold flex items-center gap-3 hover:bg-surface-container transition-all border border-outline-variant/20">
                  <span className="material-symbols-outlined">swap_horiz</span>
                  <span>取引する (Trade)</span>
                </button>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="bg-surface-container-low p-8 rounded-lg border border-outline-variant/10">
                <h3 className="text-sm font-semibold mb-6 text-on-surface-variant flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">account_balance</span>
                  資産の概要 (Asset Overview)
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-on-surface-variant text-sm">Japanese Yen (JPY)</span>
                    <span className="font-medium">¥45,000</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-on-surface-variant text-sm">JPYC Stablecoin</span>
                    <span className="font-medium">82,500.00</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-on-surface-variant text-sm">TEC Token</span>
                    <span className="font-medium">450.25</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bento Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="md:col-span-2 bg-surface-container-low rounded-lg p-8 relative overflow-hidden h-64 border border-outline-variant/10">
            <div className="relative z-10">
              <h4 className="font-headline text-xl font-bold mb-2">セキュリティ・シールド (Security Shield)</h4>
              <p className="text-on-surface-variant text-sm max-w-xs">あなたの資産は王国のマルチシグ生体認証によって保護されています (Your assets are protected by Kingdom's multi-sig biometric verification.)</p>
            </div>
            <div className="absolute right-[-20px] bottom-[-20px] opacity-5 rotate-12">
              <span className="material-symbols-outlined text-[160px]">verified_user</span>
            </div>
          </div>
          <div className="bg-primary text-on-primary rounded-lg p-8 flex flex-col justify-between h-64 shadow-lg">
            <span className="material-symbols-outlined text-4xl">auto_graph</span>
            <div>
              <p className="text-primary-container text-xs font-label mb-1">週間収益 (Weekly Earnings)</p>
              <p className="text-2xl font-bold font-headline">+12.5% の成長 (+12.5% Growth)</p>
            </div>
          </div>
        </div>

        {/* History */}
        <section>
          <div className="flex justify-between items-end mb-8">
            <h3 className="text-2xl font-bold font-headline tracking-tight text-primary">取引履歴 (Transaction History)</h3>
            <button className="text-sm font-medium text-on-surface-variant hover:text-primary flex items-center gap-1">
              すべて見る (See All) <span className="material-symbols-outlined text-sm">chevron_right</span>
            </button>
          </div>
          <div className="bg-white rounded-lg overflow-hidden border border-outline-variant/10 shadow-sm overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-surface-container-low text-on-surface-variant text-[10px] uppercase tracking-widest font-bold">
                <tr>
                  <th className="px-8 py-4">種類 (Type)</th>
                  <th className="px-8 py-4">詳細 (Details)</th>
                  <th className="px-8 py-4 text-right">金額 (Amount)</th>
                  <th className="px-8 py-4 text-right">ステータス (Status)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10">
                {[
                  { type: 'マーケットでの購入 (Market Purchase)', detail: 'ゼン・メディテーション・クッション (Zen Meditation Cushion) (TEC)', amount: '- 12.00 TEC', status: '完了済み (Completed)', color: 'error', icon: 'shopping_bag', iconBg: 'bg-tertiary-fixed', iconColor: 'text-tertiary' },
                  { type: '貢献報酬 (Contribution Reward)', detail: 'コミュニティハブのホスティング (Community Hub Hosting)', amount: '+ 45.00 WNP', status: '獲得済み (Earned)', color: 'primary', icon: 'volunteer_activism', iconBg: 'bg-primary-fixed', iconColor: 'text-primary' },
                  { type: '通貨スワップ (Currency Swap)', detail: 'JPY → JPYC', amount: '10,000 JPYC', status: '交換済み (Swapped)', color: 'on-surface', icon: 'currency_exchange', iconBg: 'bg-secondary-fixed', iconColor: 'text-secondary' },
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-surface-container-low/50 transition-colors">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full ${row.iconBg} flex items-center justify-center ${row.iconColor}`}>
                          <span className="material-symbols-outlined">{row.icon}</span>
                        </div>
                        <span className="font-medium text-sm">{row.type}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-on-surface-variant text-sm">{row.detail}</td>
                    <td className={`px-8 py-6 text-right font-semibold text-${row.color}`}>{row.amount}</td>
                    <td className="px-8 py-6 text-right">
                      <span className={`text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full ${row.status.includes('Completed') || row.status.includes('完了済み') ? 'bg-error-container text-error' : (row.status.includes('Earned') || row.status.includes('獲得済み')) ? 'bg-primary-container text-primary' : 'bg-surface-container-high'}`}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <Navigation activeTab="wallet" />
    </div>
  );
};

export default Wallet;
