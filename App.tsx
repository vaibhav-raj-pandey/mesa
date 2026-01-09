import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  HelpCircle, 
  User, 
  Code, 
  Cpu, 
  Briefcase, 
  GraduationCap, 
  Mail, 
  Share2, 
  FileText, 
  Trash2,
  Calendar,
  MapPin,
  Trophy,
  Volume2,
  VolumeX
} from 'lucide-react';
import { 
  USER_NAME, 
  USER_TITLE, 
  SUMMARY, 
  SKILLS, 
  EXPERIENCE, 
  PROJECTS, 
  EDUCATION, 
  ACHIEVEMENTS,
  USER_EMAIL,
  USER_PHONE
} from './constants';
import { CommandType, CommandHistory } from './types';

// Audio Utility
const playTypingSound = () => {
  try {
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.type = 'sine';
    // Sharp high frequency click for mechanical feel
    oscillator.frequency.setValueAtTime(Math.random() * 200 + 700, audioCtx.currentTime);
    
    gainNode.gain.setValueAtTime(0.015, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.03);

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 0.03);
  } catch (e) {
    // Fail silently if browser blocks audio
  }
};

// Component that types a single line or string character by character
const TypedLine: React.FC<{ 
  text: string; 
  onComplete?: () => void; 
  isMuted: boolean; 
  className?: string;
  delay?: number;
}> = ({ text, onComplete, isMuted, className = "", delay = 15 }) => {
  const [displayedText, setDisplayedText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + text[index]);
        setIndex(prev => prev + 1);
        if (!isMuted) playTypingSound();
      }, delay);
      return () => clearTimeout(timeout);
    } else if (onComplete) {
      onComplete();
    }
  }, [index, text, isMuted, delay, onComplete]);

  return <span className={className}>{displayedText}</span>;
};

// Sequentially types multiple elements
const SequentialOutput: React.FC<{ 
  items: Array<{ type: 'text' | 'component', content: any, className?: string }>;
  onComplete: () => void;
  isMuted: boolean;
}> = ({ items, onComplete, isMuted }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    if (currentIndex < items.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="space-y-1">
      {items.map((item, idx) => {
        if (idx > currentIndex) return null;
        if (item.type === 'text') {
          return (
            <div key={idx} className={item.className}>
              <TypedLine 
                text={item.content} 
                isMuted={isMuted} 
                onComplete={idx === currentIndex ? handleNext : undefined} 
              />
            </div>
          );
        }
        return (
          <div key={idx} className={`animate-in fade-in duration-300 ${item.className}`}>
            {item.content}
            {idx === currentIndex && <span className="hidden">{/* Immediate trigger for non-text items */ setTimeout(handleNext, 100)}</span>}
          </div>
        );
      })}
    </div>
  );
};

const App: React.FC = () => {
  const [history, setHistory] = useState<CommandHistory[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    handleCommand(CommandType.ABOUT);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history, isTyping]);

  const focusInput = () => {
    if (!isTyping) inputRef.current?.focus();
  };

  const handleCommand = useCallback((cmd: string) => {
    const cleanCmd = cmd.toLowerCase().trim();
    let sequence: Array<{ type: 'text' | 'component', content: any, className?: string }> = [];

    if (cleanCmd === CommandType.CLEAR) {
      setHistory([]);
      return;
    }

    setIsTyping(true);

    switch (cleanCmd) {
      case CommandType.HELP:
        sequence = [
          { type: 'text', content: 'AVAILABLE COMMANDS:', className: 'text-[#00ff00] font-bold underline' },
          { type: 'component', content: (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2 font-mono">
              {Object.values(CommandType).map(c => (
                <div key={c} className="text-[#00ff00]">
                  <span className="font-bold underline cursor-pointer" onClick={() => !isTyping && handleCommand(c)}>{c}</span>
                </div>
              ))}
            </div>
          )}
        ];
        break;

      case CommandType.ABOUT:
        sequence = [
          { type: 'text', content: '>> INITIALIZING BIO_DATA...', className: 'text-[#00ff00] font-bold' },
          { type: 'text', content: SUMMARY, className: 'leading-relaxed' },
          { type: 'text', content: 'CORE_SPECIALIZATIONS:', className: 'font-bold mt-2 underline' },
          { type: 'text', content: '[+] Embedded Systems & Firmware' },
          { type: 'text', content: '[+] 802.11 / Wi-Fi Stack Development' },
          { type: 'text', content: '[+] Linux Device Drivers' },
          { type: 'text', content: '[+] Full-Stack Web (MERN)' }
        ];
        break;

      case CommandType.SKILLS:
        sequence = [
          { type: 'text', content: 'EXTRACTING SKILLS_MATRIX...', className: 'text-[#00ff00] font-bold underline' },
          ...SKILLS.map(cat => ({
            type: 'component' as const,
            content: (
              <div className="mt-2">
                <p className="font-bold text-[#00ff00]">{cat.category}:</p>
                <div className="flex flex-wrap gap-x-2">
                  {cat.items.map(item => <span key={item} className="text-white opacity-80">[{item}]</span>)}
                </div>
              </div>
            )
          }))
        ];
        break;

      case CommandType.EXPERIENCE:
        sequence = [
          { type: 'text', content: 'WORK_HISTORY_LOG:', className: 'text-xl font-bold text-[#00ff00]' },
          ...EXPERIENCE.map(exp => ({
            type: 'component' as const,
            content: (
              <div className="border-l-2 border-[#004400] pl-4 my-4">
                <p className="font-bold text-lg text-[#00ff00]">{exp.role} | {exp.company}</p>
                <p className="text-[#00aa00] text-sm italic">{exp.period}</p>
                <ul className="mt-2 space-y-1">
                  {exp.points.map((p, i) => <li key={i} className="text-sm opacity-90">• {p}</li>)}
                </ul>
              </div>
            )
          }))
        ];
        break;

      case CommandType.PROJECTS:
        sequence = [
          { type: 'text', content: 'PROJECT_REPOSITORY:', className: 'text-[#00ff00] font-bold' },
          ...PROJECTS.map(proj => ({
            type: 'component' as const,
            content: (
              <div className="p-3 border border-[#004400] my-2">
                <p className="font-bold text-[#00ff00]">{proj.title}</p>
                <p className="text-sm opacity-80">{proj.description}</p>
              </div>
            )
          }))
        ];
        break;

      case CommandType.EDUCATION:
        sequence = [
          { type: 'text', content: 'ACADEMIC_RECORDS:', className: 'text-[#00ff00] font-bold' },
          ...EDUCATION.map(edu => ({
            type: 'text' as const,
            content: `${edu.degree} | ${edu.period} | ${edu.score}`,
            className: 'text-sm border-b border-[#002200] pb-1'
          })),
          { type: 'text', content: 'ACHIEVEMENTS:', className: 'font-bold mt-4 text-[#00ff00]' },
          ...ACHIEVEMENTS.map(ach => ({ type: 'text' as const, content: `> ${ach}`, className: 'text-sm opacity-80' }))
        ];
        break;

      case CommandType.CONTACT:
        sequence = [
          { type: 'text', content: 'CONTACT_TERMINALS:', className: 'text-[#00ff00] font-bold underline' },
          { type: 'text', content: `Email: ${USER_EMAIL}` },
          { type: 'text', content: `Phone: ${USER_PHONE}` },
          { type: 'text', content: 'Location: Bangalore, India' }
        ];
        break;

      case CommandType.RESUME:
        sequence = [
          { type: 'text', content: 'LOCATING_RESUME_FILE...', className: 'italic opacity-50' },
          { type: 'component', content: (
            <div className="mt-2 flex items-center gap-4 p-4 border border-[#004400]">
              <FileText size={32} className="text-[#00ff00]" />
              <div>
                <p className="font-bold">VAIBHAV_CV_2025.PDF</p>
                <button className="text-xs text-[#00ff00] border border-[#00ff00] px-2 py-0.5 mt-1 hover:bg-[#00ff00] hover:text-black transition-colors font-bold">
                  [DOWNLOAD_NOW]
                </button>
              </div>
            </div>
          )}
        ];
        break;

      default:
        sequence = [
          { type: 'text', content: `[ERROR] UNKNOWN_PROTOCOL: '${cleanCmd}'`, className: 'text-red-500 font-bold' },
          { type: 'text', content: "Type 'help' to see authorized commands.", className: 'text-xs opacity-50' }
        ];
        break;
    }

    const outputComponent = (
      <SequentialOutput 
        items={sequence} 
        isMuted={isMuted} 
        onComplete={() => setIsTyping(false)} 
      />
    );

    setHistory(prev => [...prev, {
      command: cmd,
      output: outputComponent,
      timestamp: Date.now()
    }]);
  }, [isMuted, isTyping]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (isTyping) return;
    if (e.key === 'Enter' && input.trim()) {
      handleCommand(input);
      setInput('');
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-8 flex flex-col max-w-5xl mx-auto" onClick={focusInput}>
      <header className="mb-8 border-b border-[#004400] pb-4 flex justify-between items-end">
        <div>
          <h1 className="text-4xl md:text-6xl font-bold glow-text terminal-font tracking-tighter uppercase">
            {USER_NAME}
          </h1>
          <p className="text-[#00aa00] text-sm md:text-lg mt-1 tracking-widest font-mono">
            {USER_TITLE}
          </p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <button 
            onClick={(e) => { e.stopPropagation(); setIsMuted(!isMuted); }}
            className="p-1 border border-[#004400] hover:border-[#00ff00] text-[#00ff00] rounded transition-all"
          >
            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
          <div className="text-right text-[10px] opacity-30 font-mono leading-tight">
            SYSTEM: ONLINE<br />
            IP: 192.168.1.104
          </div>
        </div>
      </header>

      <nav className="flex flex-wrap gap-2 mb-8">
        {Object.values(CommandType).map(cmd => (
          <button
            key={cmd}
            disabled={isTyping}
            onClick={() => handleCommand(cmd)}
            className="px-3 py-1 border border-[#00ff00] text-[#00ff00] hover:bg-[#00ff00] hover:text-black transition-all rounded text-xs uppercase tracking-[0.2em] terminal-font disabled:opacity-30 disabled:cursor-wait"
          >
            {cmd}
          </button>
        ))}
      </nav>

      <main className="flex-1 bg-black border-2 border-[#004400] rounded p-4 md:p-6 overflow-hidden flex flex-col relative shadow-[0_0_15px_rgba(0,255,0,0.05)]">
        <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-6 mb-4 font-mono pr-2 custom-scrollbar">
          {history.map((item, idx) => (
            <div key={item.timestamp + idx}>
              <div className="flex items-center gap-2 mb-2 text-sm opacity-50">
                <span className="text-blue-400 font-bold">vaibhav@dev</span>
                <span>:</span>
                <span className="text-purple-400">~</span>
                <span>$</span>
                <span className="text-[#00ff00]">{item.command}</span>
              </div>
              <div className="pl-6 border-l border-[#002200]">
                {item.output}
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 pt-2 border-t border-[#002200]">
          <span className="text-blue-400 font-bold text-sm">vaibhav@dev</span>
          <span className="text-white">:</span>
          <span className="text-purple-400 font-bold text-sm">~</span>
          <span className="text-white font-bold">$</span>
          <div className="flex-1 relative">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              disabled={isTyping}
              className="w-full bg-transparent border-none outline-none text-[#00ff00] caret-transparent focus:ring-0 text-sm"
              autoFocus
              spellCheck={false}
              autoComplete="off"
            />
            {!isTyping && (
              <div className="absolute left-0 top-0 pointer-events-none" style={{ left: `${input.length}ch` }}>
                <span className="cursor" />
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="mt-8 flex justify-between items-center text-[10px] opacity-20 font-mono tracking-[0.3em] uppercase">
        <div>© 2025_VAIBHAV_RAJ_PANDEY</div>
        <div className="flex gap-6">
          <span className="animate-pulse">● TX_DATA</span>
          <span className="animate-pulse delay-75">● RX_LINK</span>
        </div>
      </footer>
    </div>
  );
}

export default App;