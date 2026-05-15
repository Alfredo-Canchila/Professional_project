import React from 'react';
import { useAuthStore } from '../../store/useAuthStore';
import { Coins, Video, Zap, ChevronRight, Gift } from 'lucide-react';

const RewardsPanel: React.FC = () => {
  const { user } = useAuthStore();
  
  if (!user) return null;

  const xpToNextMilestone = 1000 - (user.xp_points % 1000);
  const milestoneProgress = ((user.xp_points % 1000) / 1000) * 100;

  return (
    <div className="soft-ui-box p-6 space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-gray-700 flex items-center gap-2">
          <Gift size={20} className="text-primary-600" />
          My Rewards
        </h3>
        <span className="text-xs font-bold text-primary-600 bg-primary-50 px-2 py-1 rounded-full uppercase">
          Beta
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Points Balance */}
        <div className="p-4 bg-white/50 rounded-2xl border border-white/20 flex flex-col items-center justify-center text-center group hover:scale-105 transition-transform cursor-default">
          <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center mb-2 text-yellow-600 shadow-sm">
            <Coins size={20} />
          </div>
          <p className="text-2xl font-black text-gray-800">{user.points_balance}</p>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Points Balance</p>
        </div>

        {/* Class Credits */}
        <div className="p-4 bg-white/50 rounded-2xl border border-white/20 flex flex-col items-center justify-center text-center group hover:scale-105 transition-transform cursor-default">
          <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center mb-2 text-secondary shadow-sm">
            <Video size={20} />
          </div>
          <p className="text-2xl font-black text-gray-800">{user.class_credits}</p>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Class Credits</p>
        </div>
      </div>

      {/* Progress to next session */}
      <div className="space-y-3">
        <div className="flex justify-between items-end">
          <div>
            <p className="text-xs font-bold text-gray-500 uppercase">Next Live Session</p>
            <p className="text-sm font-extrabold text-primary-600">Earn {xpToNextMilestone} XP more</p>
          </div>
          <Zap size={16} className="text-yellow-500 fill-current animate-pulse" />
        </div>
        <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden shadow-inner p-[2px]">
          <div 
            className="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full transition-all duration-1000 shadow-md"
            style={{ width: `${milestoneProgress}%` }}
          />
        </div>
        <p className="text-[10px] text-center text-gray-400 font-medium italic">
          Every 1,000 XP = 1 Free Private Session
        </p>
      </div>

      <button className="w-full py-3 bg-white text-gray-600 font-bold rounded-2xl soft-ui-button flex items-center justify-center gap-2 group hover:text-primary-600">
        Browse Rewards Shop
        <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  );
};

export default RewardsPanel;
