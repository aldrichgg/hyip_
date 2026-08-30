'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Clock, Facebook, Twitter, Instagram, Send, Cpu, Wallet, LogIn, UserPlus, 
  ShieldCheck, ArrowUpRight, ChevronRight, Play, ArrowDownLeft, Users, Activity
} from 'lucide-react';

export default function LandingPage() {
  const router = useRouter();
  const [serverTime, setServerTime] = useState('');
  const [amount, setAmount] = useState(1000);
  const [rate, setRate] = useState(4.0);
  const [days, setDays] = useState(20);

  useEffect(() => {
    const updateServerClock = () => {
      const now = new Date();
      const formatted = now.toISOString().replace('T', ' / ').substring(0, 22) + ' UTC';
      setServerTime(formatted);
    };
    const interval = setInterval(updateServerClock, 1000);
    updateServerClock();
    return () => clearInterval(interval);
  }, []);

  const handlePlanChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const [newRate, newDays] = e.target.value.split('|').map(Number);
    setRate(newRate);
    setDays(newDays);
  };

  const dailyProfit = (amount * rate) / 100;
  const totalProfit = dailyProfit * days;
  const grossReturn = amount + totalProfit;

  return (
    <div className="min-h-screen">
      {/* TOPBAR */}
      <div className="flex justify-between items-center bg-[#04060a] py-2 px-[5%] border-b border-[var(--border-glass)] text-[0.75rem] text-[var(--text-muted)] font-semibold tracking-wide">
        <div className="flex items-center gap-2">
          <Clock size={14} className="text-[var(--neon-gold)]" />
          HORÁRIO DO SERVIDOR: <span className="bg-[rgba(245,158,11,0.15)] text-[var(--neon-gold)] px-2 py-1 rounded-[4px]">{serverTime}</span>
        </div>
        <div className="flex gap-4">
          <a href="#" className="hover:text-white transition-colors"><Facebook size={14} /></a>
          <a href="#" className="hover:text-white transition-colors"><Twitter size={14} /></a>
          <a href="#" className="hover:text-white transition-colors"><Instagram size={14} /></a>
          <a href="#" className="hover:text-white transition-colors"><Send size={14} /></a>
        </div>
      </div>

      {/* NAVBAR */}
      <nav className="flex justify-between items-center py-5 px-[5%] bg-[var(--bg-dark)]/90 backdrop-blur-md border-b border-[var(--border-glass)] sticky top-0 z-50">
        <a href="/" className="flex items-center gap-3 text-xl font-bold font-heading">
          <div className="w-10 h-10 bg-gradient-to-br from-[var(--primary-green)] to-[#00b847] rounded-lg flex items-center justify-center text-black">
            <Cpu size={24} />
          </div>
          CYBER <span className="text-[var(--primary-green)]">NETWORK</span>
        </a>
        
        <ul className="hidden md:flex gap-8 text-[0.85rem] font-bold tracking-wider">
          <li><a href="#home" className="text-[var(--primary-green)]">INÍCIO</a></li>
          <li><a href="#about" className="text-[var(--text-main)] hover:text-[var(--primary-green)] transition-colors">SOBRE NÓS</a></li>
          <li><a href="#projects" className="text-[var(--text-main)] hover:text-[var(--primary-green)] transition-colors">ESTRATÉGIAS</a></li>
          <li><a href="#calculator" className="text-[var(--text-main)] hover:text-[var(--primary-green)] transition-colors">SIMULADOR</a></li>
        </ul>

        <div className="flex gap-4">
          <button className="btn-outline px-4 py-2 rounded-md font-bold text-[0.85rem] flex items-center gap-2">
            <LogIn size={16} /> ENTRAR
          </button>
          <button className="btn-primary px-4 py-2 rounded-md font-bold text-[0.85rem] flex items-center gap-2">
            <UserPlus size={16} /> CADASTRAR
          </button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section id="home" className="pt-24 pb-16 px-[5%] flex items-center justify-between min-h-[85vh]">
        <div className="max-w-[700px] z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[rgba(0,255,102,0.1)] border border-[rgba(0,255,102,0.2)] text-[var(--primary-green)] font-semibold text-sm mb-6">
            <ShieldCheck size={16} /> NEGOCIAÇÃO ALGORÍTMICA DE ATIVOS DIGITAIS
          </div>
          <h1 className="text-5xl md:text-6xl font-black font-heading leading-tight mb-6">
            ALOCAÇÃO <span className="text-[var(--primary-green)] drop-shadow-[0_0_25px_var(--primary-green-glow)]">INTELIGENTE</span> DE<br />
            ATIVOS DIGITAIS COM A<br />
            <span className="text-[var(--neon-gold)] drop-shadow-[0_0_25px_rgba(245,158,11,0.35)]">CYBER NETWORK</span>
          </h1>
          <p className="text-lg text-[var(--text-muted)] mb-10 max-w-[600px] leading-relaxed">
            Otimize seu capital com algoritmos de negociação quantitativa em ativos digitais e estratégias automatizadas de alta eficiência. Gestão transparente com apuração diária e resgate simplificado.
          </p>
          
          <div className="flex flex-wrap gap-5 items-center">
            <button className="btn-primary px-8 py-4 rounded-xl font-bold flex items-center gap-2">
              COMEÇAR AGORA <ArrowUpRight size={20} />
            </button>
            <a href="#projects" className="btn-secondary px-8 py-4 rounded-xl font-bold flex items-center gap-2">
              CONHECER ESTRATÉGIAS <ChevronRight size={20} />
            </a>
            
            <div className="flex items-center gap-3 cursor-pointer text-[0.85rem] font-bold text-[var(--text-muted)] hover:text-white transition-colors ml-4">
              <div className="w-12 h-12 rounded-full border border-[var(--border-glass)] flex items-center justify-center bg-[var(--card-bg)] backdrop-blur-md text-white transition-all hover:bg-white hover:text-black">
                <Play size={18} className="ml-1" />
              </div>
              VÍDEO INSTITUCIONAL
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <div className="flex justify-between items-center bg-[#0a0f18] py-8 px-[5%] border-y border-[var(--border-glass)]" id="statistics">
        <div className="flex items-center gap-5">
          <div className="w-[60px] h-[60px] rounded-2xl bg-[rgba(0,255,102,0.1)] text-[var(--primary-green)] flex items-center justify-center text-2xl">
            <ArrowDownLeft size={28} />
          </div>
          <div>
            <div className="text-3xl font-black font-heading text-white">$0.00</div>
            <div className="text-[0.8rem] text-[var(--text-muted)] font-bold tracking-widest uppercase">TOTAL APORTADO</div>
          </div>
        </div>

        <div className="flex items-center gap-5">
          <div className="w-[60px] h-[60px] rounded-2xl bg-[rgba(245,158,11,0.1)] text-[var(--neon-gold)] flex items-center justify-center text-2xl">
            <ArrowUpRight size={28} />
          </div>
          <div>
            <div className="text-3xl font-black font-heading text-white">$0.00</div>
            <div className="text-[0.8rem] text-[var(--text-muted)] font-bold tracking-widest uppercase">TOTAL RESGATADO</div>
          </div>
        </div>

        <div className="flex items-center gap-5">
          <div className="w-[60px] h-[60px] rounded-2xl bg-[rgba(6,182,212,0.1)] text-[var(--neon-cyan)] flex items-center justify-center text-2xl">
            <Users size={28} />
          </div>
          <div>
            <div className="text-3xl font-black font-heading text-white">0</div>
            <div className="text-[0.8rem] text-[var(--text-muted)] font-bold tracking-widest uppercase">INVESTIDORES ATIVOS</div>
          </div>
        </div>

        <div className="flex items-center gap-5">
          <div className="w-[60px] h-[60px] rounded-2xl bg-[rgba(168,85,247,0.1)] text-[#a855f7] flex items-center justify-center text-2xl">
            <Activity size={28} />
          </div>
          <div>
            <div className="text-3xl font-black font-heading text-white">1 DIA</div>
            <div className="text-[0.8rem] text-[var(--text-muted)] font-bold tracking-widest uppercase">DIAS EM OPERAÇÃO</div>
          </div>
        </div>
      </div>
    </div>
  );
}
