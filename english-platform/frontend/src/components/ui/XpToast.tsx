import React, { useEffect, useState } from 'react';
import { Zap, Star } from 'lucide-react';

interface XpToastProps {
  xp: number;
  streak: number;
  badges: { name: string; icon: string }[];
  onDismiss: () => void;
}

const XpToast: React.FC<XpToastProps> = ({ xp, streak, badges, onDismiss }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Animate in
    setTimeout(() => setVisible(true), 50);
    // Auto-dismiss after 4s
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onDismiss, 500);
    }, 4000);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  return (
    <div className={`fixed bottom-8 right-8 z-50 transition-all duration-500 ${visible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
      <div className="soft-ui-box bg-white p-6 min-w-[280px] space-y-4 border-2 border-primary-100 shadow-2xl">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-primary-600 text-white flex items-center justify-center shadow-lg animate-bounce">
            <Zap size={24} fill="currentColor" />
          </div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">XP Earned!</p>
            <p className="text-2xl font-extrabold text-primary-600">+{xp} XP</p>
          </div>
        </div>

        {streak > 1 && (
          <div className="flex items-center gap-2 p-3 bg-orange-50 rounded-xl border border-orange-100">
            <span className="text-xl">🔥</span>
            <span className="font-bold text-orange-600">{streak} Day Streak!</span>
          </div>
        )}

        {badges.map((b) => (
          <div key={b.name} className="flex items-center gap-3 p-3 bg-yellow-50 rounded-xl border border-yellow-100">
            <span className="text-2xl">{b.icon}</span>
            <div>
              <p className="text-xs font-bold text-yellow-700 uppercase tracking-wider">New Badge!</p>
              <p className="font-bold text-gray-800 text-sm">{b.name}</p>
            </div>
          </div>
        ))}

        <button
          onClick={() => { setVisible(false); setTimeout(onDismiss, 300); }}
          className="w-full text-center text-xs font-bold text-gray-400 hover:text-gray-600 transition-colors"
        >
          Dismiss
        </button>
      </div>
    </div>
  );
};

export default XpToast;
