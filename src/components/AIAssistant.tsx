import React, { useState, useEffect, useRef } from 'react';
import { apiService, AIChat, Child } from '../services/api';
import { Send, Bot, User, Sparkles, MessageSquare, AlertCircle, PhoneCall, ShieldAlert } from 'lucide-react';

interface AIAssistantProps {
  child: Child;
  userId: string;
  screeningStatus: string;
}

export const AIAssistant: React.FC<AIAssistantProps> = ({ child, userId, screeningStatus }) => {
  const [messages, setMessages] = useState<AIChat['messages']>([]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [redFlagAlert, setRedFlagAlert] = useState(false);
  const [error, setError] = useState('');

  const chatEndRef = useRef<HTMLDivElement>(null);

  const suggestionCards = [
    { text: `Tips stimulasi bicara untuk ${child.name} usia ${child.ageInMonths} bulan`, query: `Berikan tips stimulasi bicara yang tepat untuk anak saya ${child.name} yang berumur ${child.ageInMonths} bulan.` },
    { text: 'Bagaimana melatih kontak mata anak?', query: 'Bagaimana cara melatih anak agar mau menatap mata ketika diajak berbicara?' },
    { text: 'Bahasa bilingual di rumah, amankah?', query: 'Di rumah kami memakai dua bahasa (bilingual), apakah ini bisa menyebabkan anak terlambat bicara?' },
  ];

  useEffect(() => {
    const loadChat = async () => {
      try {
        const chat = await apiService.getAIChat(child.id, userId);
        setMessages(chat.messages);
        setRedFlagAlert(chat.redFlagDetected);
      } catch (err: any) {
        console.error('Failed to load chat history:', err);
      }
    };
    loadChat();
  }, [child.id, userId]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;
    setLoading(true);
    setError('');

    // Optimistically add user message
    const tempUserMsg = { sender: 'user' as const, content: text, timestamp: new Date().toISOString() };
    setMessages(prev => [...prev, tempUserMsg]);
    setInputValue('');

    try {
      const response = await apiService.sendAIMessage(child.id, userId, text);
      setMessages(response.messages);
      setRedFlagAlert(response.redFlagDetected);
    } catch (err: any) {
      setError('Gagal mengirim pesan ke AI. Silakan coba lagi.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-outline-variant/30 shadow-xl overflow-hidden flex flex-col h-[600px] relative">
      {/* Decorative background blur */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary-fixed-dim/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header */}
      <div className="bg-primary text-white p-6 relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-white/10 rounded-xl">
            <Bot className="w-6 h-6 text-primary-fixed" />
          </div>
          <div>
            <h3 className="font-display font-extrabold text-lg flex items-center gap-1.5">
              AI Parenting Assistant
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-success-green text-white rounded-full">
                Live
              </span>
            </h3>
            <p className="text-xs text-primary-fixed/80">
              Konteks: {child.name} ({child.ageInMonths} Bulan) • Screening: {screeningStatus}
            </p>
          </div>
        </div>
      </div>

      {/* Red Flag Warning Banner */}
      {redFlagAlert && (
        <div className="bg-error/10 border-b border-error/20 p-4 flex gap-3 items-start relative z-10 animate-fade-in">
          <ShieldAlert className="w-5 h-5 text-error shrink-0 mt-0.5" />
          <div className="text-xs">
            <p className="font-bold text-error">Rekomendasi Rujukan Profesional Aktif</p>
            <p className="text-on-surface/80 mt-0.5">
              AI mendeteksi percakapan mengarah pada indikasi klinis *Red Flag*. Kami sangat menyarankan untuk menjadwalkan konsultasi dengan **Dokter Anak Sp.A(K)** atau **Terapis Wicara**.
            </p>
          </div>
        </div>
      )}

      {/* Chat Area */}
      <div className="flex-1 p-6 overflow-y-auto bg-surface-warm/30 space-y-4 relative z-10">
        {messages.length === 0 && (
          <div className="text-center py-12 max-w-md mx-auto space-y-4">
            <div className="inline-flex p-3 bg-teal-muted rounded-full text-primary">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h4 className="font-display font-bold text-on-surface">Tanya Apapun Tentang Bicara Anak</h4>
            <p className="text-xs text-outline">
              Tanyakan seputar kekhawatiran, cara menstimulasi, atau penjelasan hasil screening. Asisten membaca profil perkembangan {child.name} untuk memberikan jawaban relevan.
            </p>

            <div className="pt-4 grid grid-cols-1 gap-2.5">
              {suggestionCards.map((card, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(card.query)}
                  className="p-3 text-left bg-white border border-outline-variant/40 hover:border-primary rounded-xl text-xs font-semibold text-primary-container hover:bg-teal-muted/20 hover:scale-[1.01] transition-all cursor-pointer flex items-center justify-between group"
                >
                  <span>{card.text}</span>
                  <Sparkles className="w-3.5 h-3.5 text-growth-orange opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex gap-3 max-w-[85%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
          >
            <div
              className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-xs font-bold ${
                msg.sender === 'user' ? 'bg-primary text-white' : 'bg-teal-muted text-primary border border-primary/10'
              }`}
            >
              {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div
              className={`p-4 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
                msg.sender === 'user'
                  ? 'bg-primary text-white rounded-tr-none shadow-md'
                  : 'bg-white text-on-surface rounded-tl-none border border-outline-variant/30 shadow-sm'
              }`}
            >
              {msg.content}
              <span
                className={`block text-[9px] mt-1.5 text-right ${
                  msg.sender === 'user' ? 'text-white/60' : 'text-outline'
                }`}
              >
                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex gap-3 max-w-[85%]">
            <div className="w-8 h-8 rounded-full shrink-0 flex items-center justify-center bg-teal-muted text-primary border border-primary/10">
              <Bot className="w-4 h-4" />
            </div>
            <div className="p-4 bg-white text-on-surface rounded-2xl rounded-tl-none border border-outline-variant/30 shadow-sm flex items-center gap-1.5 py-3.5">
              <div className="w-1.5 h-1.5 bg-outline rounded-full animate-bounce"></div>
              <div className="w-1.5 h-1.5 bg-outline rounded-full animate-bounce [animation-delay:0.2s]"></div>
              <div className="w-1.5 h-1.5 bg-outline rounded-full animate-bounce [animation-delay:0.4s]"></div>
            </div>
          </div>
        )}

        {error && <div className="text-center text-xs text-error font-semibold py-2 bg-error/5 rounded-lg">{error}</div>}
        <div ref={chatEndRef} />
      </div>

      {/* Input Box */}
      <div className="p-4 border-t border-outline-variant/20 bg-white relative z-10">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage(inputValue);
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={loading}
            placeholder={`Ketik pesan Anda untuk menstimulasi ${child.name}...`}
            className="flex-1 px-4 py-3 rounded-xl border border-outline-variant focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
          />
          <button
            type="submit"
            disabled={loading || !inputValue.trim()}
            className="p-3 bg-primary text-white rounded-xl hover:bg-surface-tint active:scale-95 transition-all disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        {/* Disclaimer Note */}
        <p className="text-[9px] text-outline text-center mt-3 leading-normal">
          Disclaimer: AI Parenting Assistant adalah alat informasi stimulasi perkembangan, bukan pengganti konsultasi medis profesional. Jangan abaikan saran medis profesional karena informasi dari AI.
        </p>
      </div>
    </div>
  );
};
