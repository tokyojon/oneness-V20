import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createClient } from '../utils/supabase/client';

const AuthView: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const supabase = createClient();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName,
              avatar_url: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
            }
          }
        });
        if (error) throw error;
        navigate('/onboarding');
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        navigate('/dashboard');
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-surface text-on-surface font-body min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative Aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-primary/5 via-primary-container/5 to-transparent rounded-full blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-sm relative z-10 space-y-12 text-center">
        <header className="space-y-4">
          <div className="w-20 h-20 bg-primary/10 rounded-[2rem] mx-auto flex items-center justify-center shadow-inner border border-primary/10">
            <span className="material-symbols-outlined text-4xl text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>spa</span>
          </div>
          <h1 className="text-3xl font-headline font-extrabold tracking-tight text-on-surface uppercase">ワンネス キングダム (Oneness Kingdom)</h1>
          <p className="text-on-surface-variant font-medium tracking-wide italic opacity-80">
            {isSignUp ? "スピリチュアルな旅を始めましょう (Begin your spiritual journey)" : "あなたの聖域へようこそ (Welcome back to your sanctuary)"}
          </p>
        </header>

        <form onSubmit={handleAuth} className="space-y-6 text-left">
          {isSignUp && (
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant ml-2">氏名 (Full Name)</label>
              <input 
                type="text" 
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="スピリチュアル名 (Spiritual Name)"
                className="w-full bg-white border border-outline-variant/30 rounded-xl px-4 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                required
              />
            </div>
          )}
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant ml-2">メールアドレス (Email Address)</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="messenger@oneness.io"
              className="w-full bg-white border border-outline-variant/30 rounded-xl px-4 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant ml-2">秘密の柱 (Secret Pillar (Password))</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-white border border-outline-variant/30 rounded-xl px-4 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              required
            />
          </div>

          {error && <p className="text-error text-xs font-bold text-center bg-error-container/20 p-3 rounded-lg">{error}</p>}

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-on-primary rounded-xl py-4 font-bold uppercase tracking-widest text-xs shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
          >
            {loading ? "調整中... (Aligning Gears...)" : (isSignUp ? "キングダムに登録 (Enroll in Kingdom)" : "聖域に入る (Enter Sanctuary)")}
          </button>
        </form>

        <footer className="pt-8">
          <button 
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-on-surface-variant hover:text-primary transition-colors text-xs font-bold uppercase tracking-widest"
          >
            {isSignUp ? "すでにペルソナをお持ちですか？ ログイン (Already have a persona? Login)" : "初めてですか？ アカウント作成 (First time here? Create Account)"}
          </button>
        </footer>
      </div>

      {/* Background Motifs */}
      <div className="fixed top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32 blur-[80px]"></div>
      <div className="fixed bottom-0 left-0 w-64 h-64 bg-tertiary/5 rounded-full -ml-32 -mb-32 blur-[80px]"></div>
    </div>
  );
};

export default AuthView;
