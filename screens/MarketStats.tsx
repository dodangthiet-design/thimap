
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell, Tooltip } from 'recharts';
import { AppScreen } from '../types';

const data = [
  { name: '2020', value: 300 },
  { name: '2024', value: 650 },
  { name: '2027', value: 920 },
  { name: '2030', value: 1200 },
];

interface MarketStatsProps {
  onNavigate: (screen: AppScreen) => void;
}

const MarketStats: React.FC<MarketStatsProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col pb-20">
      <header className="flex items-center p-4 justify-between sticky top-0 bg-background-dark/80 backdrop-blur-md border-b border-white/5 z-20">
        <button onClick={() => onNavigate(AppScreen.HOME)} className="size-10 flex items-center justify-center rounded-full bg-surface-dark text-white">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <div className="text-center">
          <p className="text-[10px] text-gold uppercase font-bold tracking-[0.2em]">Slide 3/12</p>
          <h2 className="text-white text-sm font-bold">Thị trường & Tiềm năng</h2>
        </div>
        <button className="size-10 flex items-center justify-center rounded-full bg-surface-dark text-white">
          <span className="material-symbols-outlined">share</span>
        </button>
      </header>

      <main className="flex-1 p-6 space-y-8">
        <header>
          <div className="inline-flex items-center gap-2 mb-4 bg-primary/10 px-3 py-1.5 rounded-full border border-primary/20">
            <span className="material-symbols-outlined text-primary text-[16px]">trending_up</span>
            <span className="text-primary text-[10px] font-extrabold uppercase tracking-widest">Cơ hội đầu tư tỷ đô</span>
          </div>
          <h1 className="text-white font-display text-4xl font-bold leading-tight mb-4 italic">
            Thị trường <span className="text-primary gold-shimmer">tỷ USD</span><br/>đang bị bỏ ngỏ
          </h1>
          <p className="text-gray-400 text-sm leading-relaxed">
            Sự bùng nổ của tài sản số và nhu cầu cấp thiết về kế hoạch di sản trực tuyến tạo ra một "đại dương xanh" mới.
          </p>
        </header>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-5 bg-surface-dark rounded-2xl border border-white/5">
            <p className="text-gray-500 text-[10px] font-bold uppercase mb-2">Tổng tài sản số</p>
            <p className="text-primary text-2xl font-black">$24.8T</p>
            <p className="text-emerald-400 text-[10px] font-bold mt-1">+12.4% YoY</p>
          </div>
          <div className="p-5 bg-surface-dark rounded-2xl border border-white/5">
            <p className="text-gray-500 text-[10px] font-bold uppercase mb-2">CAGR Dự kiến</p>
            <p className="text-primary text-2xl font-black">+45.2%</p>
            <p className="text-gray-400 text-[10px] font-bold mt-1">Thị trường ưu tiên</p>
          </div>
        </div>

        <div className="bg-surface-dark rounded-3xl p-6 border border-white/5 relative overflow-hidden">
          <h3 className="text-white text-lg font-bold mb-1">Tăng trưởng tài sản</h3>
          <p className="text-gray-500 text-[11px] uppercase font-bold mb-8">Quy mô thị trường (Tỷ USD)</p>
          
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <XAxis dataKey="name" stroke="#475569" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{fill: 'transparent'}}
                  contentStyle={{ backgroundColor: '#131C20', border: 'none', borderRadius: '8px', color: '#13ec80' }}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === data.length - 1 ? '#13ec80' : '#1e293b'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          <div className="mt-6 text-center">
            <p className="text-primary text-3xl font-black">$1,200B</p>
            <p className="text-gold text-[10px] font-bold uppercase tracking-[0.2em]">Mục tiêu 2030</p>
          </div>
        </div>

        <div className="p-6 bg-surface-dark rounded-2xl border border-white/5 flex items-center gap-6">
          <div className="relative size-24 shrink-0">
            <svg className="size-full -rotate-90" viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="15.9" fill="none" stroke="#1e293b" strokeWidth="3" />
              <circle cx="18" cy="18" r="15.9" fill="none" stroke="#13ec80" strokeWidth="3" strokeDasharray="72, 100" strokeLinecap="round" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xl font-black">72%</span>
              <span className="text-[8px] uppercase font-bold">Gen Z</span>
            </div>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm mb-1">Di chúc trực tuyến</h4>
            <p className="text-gray-400 text-xs leading-relaxed">72% thế hệ Gen Z & Alpha sẵn sàng sử dụng các dịch vụ thừa kế số hóa.</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MarketStats;
