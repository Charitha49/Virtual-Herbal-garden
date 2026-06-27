import React, { useState } from 'react';
import { UserSession } from '../types';
import { Leaf, Mail, Lock, User, Sparkles, Sprout, ArrowRight, ShieldCheck } from 'lucide-react';

interface AuthScreenProps {
  onLoginSuccess: (session: UserSession) => void;
}

export default function AuthScreen({ onLoginSuccess }: AuthScreenProps) {
  const [isSignUp, setIsSignUp] = useState<boolean>(false);
  const [username, setUsername] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [successAnimation, setSuccessAnimation] = useState<boolean>(false);

  // Initialize a freshly designed guest account instantly for speedy access
  const handleGuestAccess = () => {
    const guestSession: UserSession = {
      username: 'Botanical Wanderer',
      email: 'guest@herbalgarden.org',
      joinedAt: new Date().toISOString(),
      favoritePlants: ['Tulsi', 'Chamomile'],
      myGarden: [
        {
          id: 'starter-plot',
          plantCommonName: 'Tulsi',
          plantedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
          wateredAt: new Date().toISOString(),
          growthProgress: 42,
          growthStage: 'Seedling',
          notes: 'Sprouting beautifully! Likes damp warm soil.'
        }
      ]
    };
    onLoginSuccess(guestSession);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!email || !password) {
      setErrorMsg('Please supply all required authentication credentials.');
      return;
    }

    if (isSignUp && !username) {
      setErrorMsg('Please input a beautiful botanist moniker.');
      return;
    }

    // Process signup or login
    const targetUsername = isSignUp ? username : email.split('@')[0];

    const currentSession: UserSession = {
      username: targetUsername,
      email: email,
      joinedAt: new Date().toISOString(),
      favoritePlants: isSignUp ? [] : ['Tulsi', 'Aloe Vera'],
      myGarden: isSignUp ? [] : [
        {
          id: 'starter-plot',
          plantCommonName: 'Aloe Vera',
          plantedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
          wateredAt: new Date().toISOString(),
          growthProgress: 65,
          growthStage: 'Vegetative',
          notes: 'Loves indirect solar rays.'
        }
      ]
    };

    // Transition effect
    setSuccessAnimation(true);
    setTimeout(() => {
      onLoginSuccess(currentSession);
    }, 1200);
  };

  if (successAnimation) {
    return (
      <div className="w-full max-w-md mx-auto p-12 text-center bg-[#FDFDFB] rounded-3xl border border-[#E8E8E1] shadow-sm flex flex-col items-center justify-center min-h-[400px]">
        <div className="w-16 h-16 rounded-full bg-[#F4F4ED] flex items-center justify-center mb-6 border border-[#E8E8E1] text-[#7D9D64] animate-bounce">
          <Sprout className="w-8 h-8 animate-pulse" />
        </div>
        <h3 className="text-2xl font-serif text-[#2D3321] mb-2">
          Generating Your Passport
        </h3>
        <p className="text-xs text-[#5C634F] max-w-xs mb-3">
          Preparing soil plots, configuring WebGL virtual lenses, and creating your herbalist logbook...
        </p>
        <div className="w-24 h-1 bg-[#E8E8E1] rounded-full overflow-hidden mt-4">
          <div className="h-full bg-[#7D9D64] rounded-full animate-infinite-loading w-1/2" />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto p-4 md:p-6" id="auth-screen-view">
      <div className="bg-[#FDFDFB] rounded-3xl border border-[#E8E8E1] overflow-hidden shadow-sm grid grid-cols-1 md:grid-cols-12">
        
        {/* LEFT DECORATIVE COLUMN (5 Cols) */}
        <div className="md:col-span-5 bg-[#F4F4ED] text-[#2D3321] p-8 flex flex-col justify-between relative overflow-hidden border-b md:border-b-0 md:border-r border-[#E8E8E1]">
          {/* Subtle background layouts */}
          <div className="absolute top-10 right-10 opacity-5 pointer-events-none select-none text-[200px] leading-none transform rotate-45 font-semibold">
            🌿
          </div>
          <div className="absolute -bottom-10 -left-10 opacity-5 pointer-events-none select-none text-[200px] leading-none transform -rotate-12 font-semibold">
            🌱
          </div>

          <div className="relative">
            <div className="flex items-center gap-2 mb-80 md:mb-12">
              <div className="w-8 h-8 rounded-full bg-[#7D9D64] flex items-center justify-center text-white">
                <Leaf className="w-4 h-4" />
              </div>
              <span className="text-[10px] uppercase tracking-widest font-semibold text-[#5C634F]">
                Garden Portal v1.0
              </span>
            </div>

            <h2 className="text-3xl font-serif leading-tight tracking-tight mt-6">
              Step Into the Virtual Garden
            </h2>
            <p className="text-xs text-[#5C634F] mt-3 leading-relaxed">
              Explore scientifically authentic botanical details of worldwide medicinal plants through interactive procedural 3D models, growth simulators, and customized guidance logs.
            </p>
          </div>

          <div className="border-t border-[#E8E8E1] pt-6 mt-8 relative">
            <h4 className="text-xs font-semibold text-[#2D3321] flex items-center gap-1.5 uppercase mb-2">
              <ShieldCheck className="w-4 h-4 text-[#7D9D64]" />
              Factual Database Guarantee
            </h4>
            <p className="text-[11px] text-[#5C634F] leading-tight">
              Every specimen in our herb glossary represents genuine botanical data regarding families, climates, and verified medical uses.
            </p>
          </div>
        </div>

        {/* RIGHT INTERACTIVE FORM COLUMN (7 Cols) */}
        <div className="md:col-span-7 p-8 flex flex-col justify-center">
          
          <div className="mb-6">
            <h3 className="text-2xl font-serif text-[#2D3321]">
              {isSignUp ? 'Create Botanist Moniker' : 'Sign In to Garden Portal'}
            </h3>
            <p className="text-xs text-[#5C634F] mt-1">
              {isSignUp ? 'Join medicinal researchers worldwide.' : 'Access your customized garden plots and study logs.'}
            </p>
          </div>

          {errorMsg && (
            <div className="mb-4 text-xs font-mono bg-red-50 text-red-600 border border-red-100 rounded-xl p-3">
              ⚠️ {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && (
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-[#5C634F] font-semibold mb-1.5">
                  Herbalist Pen Name
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-3.5 w-4 h-4 text-[#A1A194]" />
                  <input
                    id="auth-username"
                    type="text"
                    required
                    placeholder="e.g. Sage Healer"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full text-[#2D3321] bg-[#F4F4ED] border-none rounded-full py-3 pl-11 pr-5 text-xs focus:ring-1 focus:ring-[#7D9D64] outline-none transition-all"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#5C634F] font-semibold mb-1.5">
                Educational Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-3.5 w-4 h-4 text-[#A1A194]" />
                <input
                  id="auth-email"
                  type="email"
                  required
                  placeholder="name@university.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-[#2D3321] bg-[#F4F4ED] border-none rounded-full py-3 pl-11 pr-5 text-xs focus:ring-1 focus:ring-[#7D9D64] outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#5C634F] font-semibold mb-1.5">
                Secret Access Code
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-3.5 w-4 h-4 text-[#A1A194]" />
                <input
                  id="auth-password"
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full text-[#2D3321] bg-[#F4F4ED] border-none rounded-full py-3 pl-11 pr-5 text-xs focus:ring-1 focus:ring-[#7D9D64] outline-none transition-all"
                />
              </div>
            </div>

            <button
              id="auth-submit-btn"
              type="submit"
              className="cursor-pointer w-full bg-[#2D3321] hover:opacity-90 text-white rounded-full py-3 text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-1.5 shadow-sm transition-all mt-6"
            >
              {isSignUp ? 'Issue Scientific License' : 'Establish Access Bridge'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Prompt Toggle */}
          <div className="mt-6 text-center">
            <button
              id="auth-toggle-mode"
              onClick={() => {
                setIsSignUp(!isSignUp);
                setErrorMsg('');
              }}
              className="cursor-pointer text-xs text-[#7D9D64] hover:text-[#2D3321] font-medium underline underline-offset-4 decoration-[#7D9D64]/40 transition-colors"
            >
              {isSignUp ? 'Already registered? Return to Log In' : 'First time researcher? Create credentials'}
            </button>
          </div>

          {/* Quick Sandbox / Guest Bypass Bypasser */}
          <div className="mt-6 pt-6 border-t border-dashed border-[#E8E8E1] flex flex-col items-center">
            <span className="text-[9px] uppercase tracking-widest text-[#A1A194] mb-3">
              - Instant Sandbox Portal -
            </span>
            <button
              id="guest-access-btn"
              onClick={handleGuestAccess}
              className="cursor-pointer border border-[#E8E8E1] bg-[#F4F4ED] hover:bg-[#E8E8E1] text-[#2D3321] py-2.5 px-6 rounded-full text-xs uppercase tracking-wider font-semibold flex items-center gap-1.5 transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#7D9D64] animate-pulse" />
              Quick Enter as Guest Botanist
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
