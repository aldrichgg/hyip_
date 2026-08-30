'use client';

import { useState } from 'react';
import { LayoutDashboard, Wallet, ArrowUpRight, ArrowDownLeft, Shield, LogOut } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-[var(--bg-dark)]">
      {/* SIDEBAR */}
      <aside className="w-[280px] bg-[#0a0f1a]/95 border-r border-[var(--border-glass)] flex flex-col p-6 sticky top-0 h-screen">
        <div className="mb-8">
          <h2 className="text-xl font-bold font-heading flex items-center gap-2">
            <Shield className="text-[var(--primary-green)]" />
            CYBER <span className="text-[var(--primary-green)]">PAINEL</span>
          </h2>
        </div>
        
        <nav className="flex-1 flex flex-col gap-2">
          <button className="flex items-center gap-3 px-4 py-3 bg-[rgba(0,255,102,0.1)] text-[var(--primary-green)] border-l-4 border-[var(--primary-green)] rounded-r-md font-bold">
            <LayoutDashboard size={20} /> Visão Geral
          </button>
          <button className="flex items-center gap-3 px-4 py-3 text-[var(--text-muted)] hover:text-white hover:bg-white/5 rounded-md transition-colors font-medium">
            <Wallet size={20} /> Meus Investimentos
          </button>
          <button className="flex items-center gap-3 px-4 py-3 text-[var(--text-muted)] hover:text-white hover:bg-white/5 rounded-md transition-colors font-medium">
            <ArrowDownLeft size={20} /> Depositar
          </button>
          <button className="flex items-center gap-3 px-4 py-3 text-[var(--text-muted)] hover:text-white hover:bg-white/5 rounded-md transition-colors font-medium">
            <ArrowUpRight size={20} /> Sacar / Resgatar
          </button>
        </nav>

        <button className="flex items-center gap-3 px-4 py-3 text-[#ef4444] hover:bg-red-500/10 rounded-md transition-colors font-bold mt-auto">
          <LogOut size={20} /> Sair da Conta
        </button>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-10">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-heading font-bold text-white">Bem-vindo de volta!</h1>
            <p className="text-[var(--text-muted)]">Resumo da sua carteira de investimentos algorítmicos.</p>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="glass-card p-6">
            <div className="text-[0.85rem] text-[var(--text-muted)] uppercase tracking-wider font-bold mb-2">SALDO DISPONÍVEL</div>
            <div className="text-3xl font-black text-[var(--primary-green)]">$0.00</div>
          </div>
          <div className="glass-card p-6 border-[var(--neon-gold)]/30">
            <div className="text-[0.85rem] text-[var(--text-muted)] uppercase tracking-wider font-bold mb-2">CAPITAL ALOCADO</div>
            <div className="text-3xl font-black text-[var(--neon-gold)]">$0.00</div>
          </div>
          <div className="glass-card p-6">
            <div className="text-[0.85rem] text-[var(--text-muted)] uppercase tracking-wider font-bold mb-2">LUCRO ACUMULADO</div>
            <div className="text-3xl font-black text-white">$0.00</div>
          </div>
        </div>
      </main>
    </div>
  );
}
