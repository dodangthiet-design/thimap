
import React from 'react';
import { AppScreen } from '../types';
import { SAMPLE_ASSETS } from '../constants';

interface HomeProps {
  onNavigate: (screen: AppScreen) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col pb-10">
      {/* Top Bar */}
      <header className="flex items-center justify-between p-6 pb-2">
        <div className="flex items-center gap-3">
          <div className="size-11 rounded-full bg-gradient-to-br from-gold to-primary p-[2px]">
            <img 
              className="rounded-full w-full h-full object-cover border-2 border-background-dark" 
              src="https://picsum.photos/100/100?random=10" 
              alt="Avatar"
            />
          </div>
          <div>
            <h2 className="text-white text-lg font-bold">Chào Minh,</h2>
            <div className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[12px] text-gold fill-1">workspace_premium</span>
              <p className="text-[10px] text-gray-400 uppercase font-extrabold tracking-widest">Thành viên Premium</p>
            </div>
          </div>
        </div>
        <button className="size-11 flex items-center justify-center rounded-full bg-surface-dark border border-white/5 relative">
          <span className="material-symbols-outlined text-2xl">notifications</span>
          <span className="absolute top-3 right-3 size-2 bg-primary rounded-full border border-surface-dark"></span>
        </button>
      </header>

      {/* Main Stats Card */}
      <div className="px-6 pt-4">
        <div className="bg-surface-dark border border-primary/30 rounded-3xl p-6 relative overflow-hidden group shadow-2xl">
          <div className="absolute top-[-20%] right-[-10%] w-48 h-48 bg-primary/10 blur-[60px] rounded-full"></div>
          <div className="flex justify-between items-start mb-6 relative z-10">
            <div>
              <p className="text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-1">Tổng quan Di sản</p>
              <h3 className="text-2xl font-extrabold text-white leading-tight">An toàn &<br/>Được bảo vệ</h3>
            </div>
            <div className="size-14 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center text-primary border border-primary/20">
              <span className="material-symbols-outlined text-3xl">verified_user</span>
            </div>
          </div>
          <div className="space-y-4 relative z-10">
            <div className="flex justify-between text-[11px] font-bold">
              <span className="text-gray-400 uppercase">Tiến độ hoàn thiện</span>
              <span className="text-primary">85%</span>
            </div>
            <div className="w-full bg-background-dark/50 rounded-full h-3 overflow-hidden border border-white/5 p-[1px]">
              <div className="bg-gradient-to-r from-primary to-emerald-400 h-full rounded-full w-[85%] shadow-glow"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Market Stats Quick Access */}
      <div className="px-6 mt-6">
        <button 
          onClick={() => onNavigate(AppScreen.MARKET_STATS)}
          className="w-full bg-surface-highlight hover:bg-slate-700 p-4 rounded-2xl border border-white/5 flex items-center justify-between group transition-all"
        >
          <div className="flex items-center gap-4">
            <div className="size-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold">
              <span className="material-symbols-outlined">insights</span>
            </div>
            <div className="text-left">
              <p className="text-white text-sm font-bold">Tiềm năng Thị trường</p>
              <p className="text-gray-400 text-[10px] uppercase font-bold tracking-widest">Cơ hội $24.8T</p>
            </div>
          </div>
          <span className="material-symbols-outlined text-gray-500 group-hover:translate-x-1 transition-transform">chevron_right</span>
        </button>
      </div>

      {/* Quick Actions */}
      <div className="px-6 mt-10">
        <h3 className="text-white font-extrabold text-base tracking-tight mb-5">Truy cập nhanh</h3>
        <div className="grid grid-cols-4 gap-4">
          {[
            { id: AppScreen.CREATE_WILL, icon: 'history_edu', label: 'Di chúc', color: 'text-gold' },
            { id: AppScreen.VAULT, icon: 'account_balance_wallet', label: 'Tài sản', color: 'text-primary' },
            { id: AppScreen.HOME, icon: 'diversity_1', label: 'Thừa kế', color: 'text-primary' },
            { id: AppScreen.ASSISTANT, icon: 'smart_toy', label: 'AI Legal', color: 'text-gold' }
          ].map((action) => (
            <button key={action.label} onClick={() => onNavigate(action.id)} className="flex flex-col items-center gap-2 group">
              <div className={`size-16 rounded-2xl bg-surface-dark border border-white/5 flex items-center justify-center group-hover:scale-105 transition-all ${action.color}`}>
                <span className="material-symbols-outlined text-3xl">{action.icon}</span>
              </div>
              <span className="text-[11px] text-gray-400 font-bold text-center leading-tight group-hover:text-white">{action.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="px-6 mt-10">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-extrabold text-base tracking-tight">Hoạt động gần đây</h3>
          <button className="text-primary text-[11px] font-black uppercase tracking-widest">Tất cả</button>
        </div>
        <div className="bg-surface-dark border border-white/5 rounded-2xl overflow-hidden divide-y divide-white/5">
          {SAMPLE_ASSETS.map((asset) => (
            <div key={asset.id} className="p-4 flex gap-4 items-center hover:bg-white/5 cursor-pointer transition-colors">
              <div className="size-11 rounded-full bg-white/5 flex items-center justify-center text-primary border border-white/5">
                <span className="material-symbols-outlined text-xl">{asset.icon}</span>
              </div>
              <div className="flex-1">
                <h4 className="text-white font-bold text-sm">{asset.name}</h4>
                <p className="text-gray-500 text-[11px] mt-0.5">{asset.type} • {asset.status}</p>
              </div>
              <span className="text-white font-bold text-sm">{asset.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
