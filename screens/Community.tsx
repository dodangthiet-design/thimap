
import React from 'react';

const Community: React.FC = () => {
  return (
    <div className="flex flex-col pb-20">
      <header className="p-6 pt-12 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-white">Bức tường<br/><span className="text-primary italic">Vĩnh hằng</span></h1>
          <p className="text-gray-500 text-xs mt-2 leading-relaxed">Nơi lưu giữ những câu chuyện vượt thời gian.</p>
        </div>
        <div className="size-12 rounded-full bg-surface-dark border border-white/10 flex items-center justify-center text-primary shadow-xl">
          <span className="material-symbols-outlined">museum</span>
        </div>
      </header>

      <div className="px-6 flex gap-3 overflow-x-auto no-scrollbar pb-6">
        {['Tất cả', 'Cảm hứng', 'Từ thiện', 'Bí mật'].map((tag, i) => (
          <button key={tag} className={`shrink-0 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest border transition-all ${i === 0 ? 'bg-primary border-primary text-black' : 'bg-surface-dark border-white/5 text-gray-400'}`}>
            {tag}
          </button>
        ))}
      </div>

      <main className="px-6 space-y-8 pb-10">
        <h3 className="text-primary text-[10px] font-black uppercase tracking-[0.3em]">Di sản tiêu biểu</h3>
        <div className="grid grid-cols-1 gap-6">
          {[
            { name: 'Nguyễn Văn An', years: '1945 — 2024', role: 'Nhà giáo Ưu tú', quote: 'Kiến thức là di sản duy nhất không bao giờ cạn kiệt...', img: 'https://picsum.photos/400/600?random=20' },
            { name: 'Trần Thị Lan', years: '1952 — 2023', role: 'Nghệ sĩ Nhân dân', quote: 'Tiếng đàn sẽ thay tôi kể tiếp những giấc mơ còn dở dang...', img: 'https://picsum.photos/400/600?random=21' },
          ].map(legacy => (
            <div key={legacy.name} className="relative aspect-[3/4] rounded-2xl overflow-hidden group shadow-2xl border border-white/5">
              <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/20 to-transparent z-10"></div>
              <img src={legacy.img} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={legacy.name} />
              <div className="absolute bottom-0 left-0 p-6 z-20 w-full">
                <p className="text-primary text-[10px] font-black uppercase tracking-widest mb-1">{legacy.role}</p>
                <h4 className="text-white text-2xl font-display font-bold leading-tight">{legacy.name}</h4>
                <p className="text-gray-400 text-[10px] font-bold mb-4">{legacy.years}</p>
                <p className="text-gray-300 text-sm italic font-light leading-relaxed border-l-2 border-primary/40 pl-3">"{legacy.quote}"</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Community;
