'use client';

import { useState } from 'react';
import { LayoutDashboard, Users, List, Settings, LogOut, Activity } from 'lucide-react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function AdminPage() {
  const chartData = {
    labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
    datasets: [
      {
        label: 'Volume de Depósitos ($)',
        data: [1500, 2300, 1800, 3200, 4500, 3800, 5200],
        borderColor: '#00FF66',
        backgroundColor: 'rgba(0, 255, 102, 0.1)',
        tension: 0.4,
      },
      {
        label: 'Volume de Saques ($)',
        data: [500, 800, 600, 1200, 900, 1500, 1100],
        borderColor: '#06B6D4',
        backgroundColor: 'transparent',
        borderDash: [5, 5],
        tension: 0.4,
      }
    ]
  };

  return (
    <div className="flex min-h-screen bg-[var(--bg-dark)]">
      {/* SIDEBAR ADMIN */}
      <aside className="w-[280px] bg-[#0a0f1a]/95 border-r border-[rgba(245,158,11,0.3)] flex flex-col p-6 sticky top-0 h-screen overflow-y-auto">
        <div className="mb-8">
          <h2 className="text-xl font-bold font-heading flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-gradient-to-br from-[var(--neon-gold)] to-[#D97706] flex items-center justify-center text-black">
              <Activity size={18} />
            </div>
            CYBER <span className="text-[var(--text-main)]">ADMIN</span>
          </h2>
        </div>
        
        <nav className="flex-1 flex flex-col gap-2">
          <button className="flex items-center gap-3 px-4 py-3 bg-[rgba(245,158,11,0.1)] text-[var(--neon-gold)] border-l-4 border-[var(--neon-gold)] rounded-r-md font-bold shadow-[inset_20px_0_30px_-20px_rgba(245,158,11,0.2)]">
            <LayoutDashboard size={20} /> Visão Geral
          </button>
          <div className="text-[0.7rem] text-[var(--text-muted)] font-bold tracking-widest mt-4 mb-2 uppercase px-4">Gestão</div>
          <button className="flex items-center gap-3 px-4 py-2.5 text-[var(--text-main)] hover:text-white hover:bg-white/5 rounded-md transition-all">
            <Users size={18} /> Usuários
          </button>
          <button className="flex items-center gap-3 px-4 py-2.5 text-[var(--text-main)] hover:text-white hover:bg-white/5 rounded-md transition-all">
            <List size={18} /> Transações
          </button>
          <div className="text-[0.7rem] text-[var(--text-muted)] font-bold tracking-widest mt-4 mb-2 uppercase px-4">Sistema</div>
          <button className="flex items-center gap-3 px-4 py-2.5 text-[var(--text-main)] hover:text-white hover:bg-white/5 rounded-md transition-all">
            <Settings size={18} /> Configurações
          </button>
        </nav>

        <button className="flex items-center gap-3 px-4 py-3 text-[#ef4444] hover:bg-red-500/10 rounded-md transition-colors font-bold mt-8">
          <LogOut size={20} /> Sair do Painel
        </button>
      </aside>

      {/* MAIN CONTENT ADMIN */}
      <main className="flex-1 p-10">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-heading font-bold text-white">Visão Geral Institucional</h1>
            <p className="text-[var(--text-muted)]">Painel de Controle Cyber Network.</p>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          <div className="glass-card p-6">
            <div className="text-[0.75rem] text-[var(--text-muted)] uppercase font-bold mb-2 tracking-wider">CAPITAL ALOCADO GLOBAL</div>
            <div className="text-2xl font-black text-white">$0.00</div>
          </div>
          <div className="glass-card p-6">
            <div className="text-[0.75rem] text-[var(--text-muted)] uppercase font-bold mb-2 tracking-wider">TOTAL RESGATADO GLOBAL</div>
            <div className="text-2xl font-black text-[var(--primary-green)]">$0.00</div>
          </div>
          <div className="glass-card p-6">
            <div className="text-[0.75rem] text-[var(--text-muted)] uppercase font-bold mb-2 tracking-wider">SOLICITAÇÕES PENDENTES</div>
            <div className="text-2xl font-black text-[#ef4444]">0</div>
          </div>
          <div className="glass-card p-6">
            <div className="text-[0.75rem] text-[var(--text-muted)] uppercase font-bold mb-2 tracking-wider">INVESTIDORES REGISTRADOS</div>
            <div className="text-2xl font-black text-[var(--neon-cyan)]">0</div>
          </div>
        </div>

        <div className="glass-card p-6 mb-10">
          <h3 className="font-bold flex items-center gap-2 mb-6 uppercase text-[0.9rem] tracking-wider text-white">
            <Activity size={18} /> Fluxo de Caixa Operacional
          </h3>
          <div className="h-[300px]">
            <Line data={chartData} options={{ maintainAspectRatio: false, responsive: true }} />
          </div>
        </div>
      </main>
    </div>
  );
}
