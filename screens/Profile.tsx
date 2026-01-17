
import React from 'react';
import { SAMPLE_HEIRS } from '../constants';

const Profile: React.FC = () => {
  return (
    <div className="flex flex-col pb-20">
      <header className="p-6 pt-16 flex flex-col items-center relative overflow-hidden">
        <div className="absolute top-0 w-full h-64 bg-gradient-to-b from-primary/10 to-transparent pointer-events-none"></div>
        <div className="relative mb-6">
          <div className="size-32 rounded-full border-4 border-surface-highlight p-1 shadow-2xl shadow-primary/20">
            <img className="size-full rounded-full object-cover" src="https://picsum.photos/200/200?random=30" alt="Profile" />
          </div>
          <div className="absolute bottom-1 right-1 bg-background-dark rounded-full p-1 border border-primary">
            <span className="material-symbols-outlined text-primary text-[16px]">verified</span>
          </div>
        </div>
        <h1 className="text-2xl font-extrabold text-white tracking-tight">Alexander Hamilton</h1>
        <p className="text-primary/60 text-xs font-bold uppercase tracking-widest mt-1">ID: THIMAP-8821 • Gold Member</p>
      </header>

      <main className="px-6 space-y-8">
        <div className="bg-surface-dark border border-white/5 rounded-3xl p-6 shadow-xl">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-white font-bold text-sm uppercase tracking-wider">Xác minh danh tính</h3>
            <span className="text-primary font-black text-sm">70%</span>
          </div>
          <div className="h-1.5 w-full bg-black/40 rounded-full overflow-hidden">
            <div className="bg-primary h-full w-[70%]" />
          </div>
          <button className="w-full mt-6 py-3 rounded-xl bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest hover:bg-primary/20 transition-all">Nâng cấp mức độ tin cậy</button>
        </div>

        <section>
          <h3 className="text-gold text-[10px] font-black uppercase tracking-[0.2em] mb-4 pl-1">Người được ủy quyền</h3>
          <div className="space-y-3">
            {SAMPLE_HEIRS.map(heir => (
              <div key={heir.id} className="flex items-center gap-4 p-4 rounded-2xl bg-surface-dark border border-white/5 hover:border-white/20 transition-all">
                <img src={heir.avatar} className="size-12 rounded-full object-cover border border-white/10" alt={heir.name} />
                <div className="flex-1">
                  <h4 className="text-white font-bold text-sm">{heir.name}</h4>
                  <p className="text-gray-500 text-[10px] mt-0.5 uppercase tracking-wide">{heir.relationship} • {heir.allocation}%</p>
                </div>
                <span className={`material-symbols-outlined text-lg ${heir.status === 'verified' ? 'text-primary' : 'text-gray-600'}`}>
                  {heir.status === 'verified' ? 'verified_user' : 'pending'}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-red-500/5 border border-red-500/10 rounded-2xl p-6">
          <div className="flex items-start gap-4">
            <div className="size-10 rounded-full bg-red-500/10 flex items-center justify-center text-red-500 shrink-0">
              <span className="material-symbols-outlined">danger</span>
            </div>
            <div>
              <h4 className="text-red-400 font-bold text-sm">Dead Man's Switch</h4>
              <p className="text-gray-500 text-xs mt-1 leading-relaxed">Kích hoạt chuyển giao di sản tự động sau 30 ngày không có tín hiệu phản hồi.</p>
            </div>
          </div>
          <button className="w-full mt-6 py-3 rounded-xl border border-red-500/20 text-red-500 font-bold text-xs uppercase tracking-widest">Cấu hình bảo vệ</button>
        </section>
      </main>
    </div>
  );
};

export default Profile;
