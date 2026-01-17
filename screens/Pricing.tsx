
import React from 'react';

const Pricing: React.FC = () => {
  return (
    <div className="flex flex-col pb-20">
      <header className="p-8 text-center pt-16">
        <span className="text-primary text-[10px] font-black uppercase tracking-[0.3em] mb-3 block">Lựa chọn đặc quyền</span>
        <h1 className="text-white font-display text-4xl font-bold leading-tight mb-4">Kiến Tạo Di Sản <br/>Vĩnh Cửu</h1>
        <p className="text-gray-400 text-sm max-w-[280px] mx-auto">Chọn gói dịch vụ phù hợp để bảo vệ và truyền lại giá trị của bạn cho thế hệ mai sau.</p>
      </header>

      <main className="px-6 space-y-8">
        {/* Free Plan */}
        <div className="bg-surface-dark rounded-3xl p-8 border border-white/5">
          <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-1">Gói Khởi Đầu</p>
          <h2 className="text-white text-3xl font-display font-bold">Miễn phí</h2>
          <button className="w-full mt-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white font-bold text-sm hover:bg-white/10 transition-all">Bắt đầu ngay</button>
          <ul className="mt-8 space-y-4">
            {['Di chúc văn bản cơ bản', '1GB dung lượng hầm số', 'Hỗ trợ AI cơ bản'].map(item => (
              <li key={item} className="flex items-center gap-3 text-gray-400 text-sm font-medium">
                <span className="material-symbols-outlined text-gray-600 text-lg">check_circle</span> {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Premium Plan */}
        <div className="bg-gradient-to-br from-[#132f23] to-[#0d1b14] rounded-3xl p-8 border-2 border-primary relative overflow-hidden emerald-glow shadow-2xl">
          <div className="absolute top-0 right-0 bg-primary px-4 py-1.5 text-black font-black text-[10px] uppercase tracking-tighter rounded-bl-xl">Phổ biến nhất</div>
          <p className="text-primary text-[10px] font-bold uppercase tracking-widest mb-1">Gói Di Sản</p>
          <div className="flex items-baseline gap-2">
            <h2 className="text-white text-3xl font-display font-bold">2.500.000</h2>
            <span className="text-gray-400 text-xs font-display italic">VNĐ / năm</span>
          </div>
          <button className="w-full mt-6 py-4 rounded-xl bg-primary text-black font-extrabold text-sm hover:brightness-110 transition-all shadow-lg shadow-primary/20">Chọn gói Di Sản</button>
          <ul className="mt-8 space-y-4">
            {['Di chúc đa phương tiện (Video/Audio)', '50GB hầm số bảo mật', 'Trợ lý AI pháp lý chuyên sâu', "1 ngôi sao trong 'Thế giới vĩnh cửu'"].map(item => (
              <li key={item} className="flex items-center gap-3 text-gray-100 text-sm font-semibold">
                <span className="material-symbols-outlined text-primary text-lg">check_circle</span> {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Lifetime Plan */}
        <div className="bg-surface-dark rounded-3xl p-8 border-2 border-gold relative overflow-hidden shadow-2xl">
          <div className="absolute top-4 right-4 bg-gold/10 px-3 py-1 border border-gold/30 rounded-full">
            <span className="text-gold font-black text-[8px] uppercase tracking-widest">Cao cấp</span>
          </div>
          <p className="text-gold text-[10px] font-bold uppercase tracking-widest mb-1">Gói Vĩnh Cửu</p>
          <div className="flex items-baseline gap-2">
            <h2 className="text-white text-3xl font-display font-bold">15.000.000</h2>
            <span className="text-gray-400 text-xs font-display italic">VNĐ / trọn đời</span>
          </div>
          <button className="w-full mt-6 py-4 rounded-xl bg-gold text-black font-extrabold text-sm hover:brightness-110 transition-all shadow-lg shadow-gold/20">Sở hữu đặc quyền</button>
        </div>
      </main>
    </div>
  );
};

export default Pricing;
