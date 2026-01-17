
import React from 'react';

const Vault: React.FC = () => {
  return (
    <div className="flex flex-col h-full">
      <header className="p-6 pt-12">
        <h1 className="text-3xl font-extrabold text-white flex items-center gap-3">
          Hầm kỹ thuật số
          <span className="material-symbols-outlined text-primary">verified_user</span>
        </h1>
        <p className="text-gray-500 text-xs mt-1 uppercase tracking-widest font-bold">Thimap Safe v2.4</p>
      </header>

      <main className="flex-1 p-6 space-y-8 overflow-y-auto no-scrollbar pb-32">
        <div className="bg-gradient-to-br from-[#132f23] to-[#0d1b14] border border-primary/30 rounded-3xl p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-4 -mt-4 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="flex items-start gap-4 mb-6">
            <div className="size-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-2xl">lock</span>
            </div>
            <div>
              <h3 className="text-white font-bold text-base">Hầm đã được khóa an toàn</h3>
              <p className="text-gray-400 text-xs mt-1 leading-relaxed">Dữ liệu được mã hóa đầu cuối AES-256 & sao lưu trên Blockchain.</p>
            </div>
          </div>
          <div className="w-full bg-black/30 rounded-full h-1.5 overflow-hidden">
            <div className="bg-primary h-full w-[35%]"></div>
          </div>
          <div className="flex justify-between mt-2 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
            <span>17.5 GB / 50 GB</span>
            <span className="text-primary">E2EE Active</span>
          </div>
        </div>

        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-bold text-lg">Thư mục an toàn</h2>
            <button className="text-primary text-sm font-bold">Sắp xếp</button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Pháp lý & Di chúc', icon: 'gavel', color: 'text-gold', count: '4 tệp' },
              { label: 'Tài sản số', icon: 'account_balance_wallet', color: 'text-primary', count: '12 tệp' },
              { label: 'Ký ức & Kỷ vật', icon: 'photo_library', color: 'text-gold', count: '1.2 GB' },
              { label: 'Lời nhắn gửi', icon: 'mail', color: 'text-primary', count: '3 tệp' },
            ].map(folder => (
              <div key={folder.label} className="bg-surface-dark border border-white/5 p-5 rounded-2xl hover:border-white/20 transition-all cursor-pointer">
                <div className={`size-12 rounded-xl bg-background-dark flex items-center justify-center mb-3 ${folder.color}`}>
                  <span className="material-symbols-outlined text-3xl">{folder.icon}</span>
                </div>
                <p className="text-white font-bold text-sm leading-tight">{folder.label}</p>
                <p className="text-gray-500 text-[10px] mt-1 uppercase font-bold">{folder.count}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-bold text-lg">Tệp gần đây</h2>
            <button className="text-gray-500 text-sm">Xem tất cả</button>
          </div>
          <div className="space-y-3">
            {[
              { name: 'Di chúc bản chính.pdf', size: '2.4 MB', time: '2h trước', type: 'pdf' },
              { name: 'Sổ tiết kiệm VCB.docx', size: '1.1 MB', time: '1d trước', type: 'doc' },
            ].map(file => (
              <div key={file.name} className="p-4 rounded-xl bg-surface-dark border border-white/5 flex items-center gap-4">
                <div className="size-10 rounded-lg bg-black/40 flex items-center justify-center text-red-400">
                  <span className="material-symbols-outlined">description</span>
                </div>
                <div className="flex-1">
                  <p className="text-white text-sm font-bold">{file.name}</p>
                  <p className="text-gray-500 text-[10px] mt-0.5">{file.size} • {file.time}</p>
                </div>
                <span className="material-symbols-outlined text-gray-600">more_vert</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Vault;
