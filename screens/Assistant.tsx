
import React, { useState, useRef, useEffect } from 'react';
import { chatWithAssistant } from '../services/geminiService';
import { Message } from '../types';

const Assistant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', content: 'Chào bạn. Tôi là trợ lý pháp lý và di sản của bạn. Tôi có thể giúp bạn soạn thảo di chúc, lưu trữ ký ức hoặc quản lý tài sản số hôm nay như thế nào?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    const response = await chatWithAssistant(userMsg);
    setMessages(prev => [...prev, { role: 'model', content: response }]);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-full bg-[#0B0F19]">
      <header className="shrink-0 flex items-center justify-between p-4 pt-12 bg-background-dark/90 backdrop-blur-md border-b border-white/5 z-20">
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center">
            <span className="material-symbols-outlined text-primary">smart_toy</span>
          </div>
          <div>
            <h2 className="text-white font-bold">Trợ lý AI THIMAP</h2>
            <div className="flex items-center gap-1">
              <span className="size-1.5 rounded-full bg-primary animate-pulse"></span>
              <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Trực tuyến</span>
            </div>
          </div>
        </div>
        <button className="text-gray-400"><span className="material-symbols-outlined">more_vert</span></button>
      </header>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-6 hide-scrollbar pt-8">
        <div className="flex justify-center mb-4">
          <span className="text-[10px] text-gray-600 bg-white/5 px-3 py-1 rounded-full uppercase font-bold tracking-widest">Hôm nay, 09:41</span>
        </div>
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-4 rounded-2xl shadow-lg ${
              msg.role === 'user' 
                ? 'bg-primary text-background-dark rounded-tr-none font-medium' 
                : 'bg-surface-dark text-white rounded-tl-none border border-white/5'
            }`}>
              <p className="text-sm leading-relaxed">{msg.content}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-surface-dark p-4 rounded-2xl rounded-tl-none border border-white/5">
              <div className="flex gap-1">
                <div className="size-1.5 bg-primary/50 rounded-full animate-bounce"></div>
                <div className="size-1.5 bg-primary/50 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="size-1.5 bg-primary/50 rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
            </div>
          </div>
        )}
      </div>

      <footer className="p-4 bg-background-dark border-t border-white/5 pb-24">
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-3">
          {['Soạn thảo điều khoản', 'Thuật ngữ pháp lý', 'Hỗ trợ tinh thần'].map(tag => (
            <button key={tag} className="shrink-0 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-gray-400 hover:text-primary transition-colors">
              {tag}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 bg-surface-dark border border-white/10 rounded-2xl p-2 px-3">
          <button className="text-gray-400"><span className="material-symbols-outlined">add_circle</span></button>
          <input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            className="flex-1 bg-transparent border-none focus:ring-0 text-white placeholder-gray-600 text-sm" 
            placeholder="Nhập tin nhắn..." 
          />
          <button onClick={handleSend} className={`size-10 rounded-full flex items-center justify-center transition-all ${input ? 'bg-primary text-black' : 'text-gray-600'}`}>
            <span className="material-symbols-outlined font-bold">send</span>
          </button>
        </div>
      </footer>
    </div>
  );
};

export default Assistant;
