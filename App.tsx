/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  ShieldAlert, 
  Calculator, 
  TrendingUp, 
  Database, 
  Landmark, 
  Terminal, 
  FileCheck, 
  Cpu, 
  Clock, 
  Network,
  Boxes,
  LayoutDashboard,
  Activity,
  Sliders,
  ChevronRight,
  Info
} from 'lucide-react';
import ExecutiveDashboard from './components/ExecutiveDashboard';
import SystemHealth from './components/SystemHealth';
import MathFoundations from './components/MathFoundations';
import FeatureEngineering from './components/FeatureEngineering';
import ArchitecturalPipeline from './components/ArchitecturalPipeline';
import RegulatoryChecklist from './components/RegulatoryChecklist';
import TransactionSimulator from './components/TransactionSimulator';
import ProductionPatterns from './components/ProductionPatterns';

export default function App() {
  const [isExpertMode, setIsExpertMode] = useState<boolean>(false);
  const [activeWorkspace, setActiveWorkspace] = useState<
    'dashboard' | 'threats' | 'regulations' | 'health' | 'math' | 'features' | 'pipeline' | 'patterns'
  >('dashboard');

  // Handle auto-routing back to basic if expert mode is toggled off while on a technical tab
  const handleToggleExpertMode = (checked: boolean) => {
    setIsExpertMode(checked);
    if (!checked && ['math', 'features', 'pipeline', 'patterns'].includes(activeWorkspace)) {
      setActiveWorkspace('dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-[#070b13] text-slate-100 flex flex-col font-sans selection:bg-amber-500/30 selection:text-amber-200">
      
      {/* 1. ENTERPRISE SOC CONTROL HEADBAR */}
      <header className="bg-slate-950/90 border-b border-slate-900 px-6 py-4 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          
          <div className="flex items-center gap-3.5">
            <div className="p-2.5 rounded-2xl bg-gradient-to-br from-amber-500/15 to-red-500/15 border border-amber-500/30 text-amber-500 shadow-lg shadow-amber-500/5">
              <ShieldAlert className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs uppercase font-mono tracking-widest text-amber-500 font-bold">Aegis Fintech Security</span>
                <span className="px-2 py-0.5 rounded text-[9px] bg-slate-900 border border-slate-800 text-slate-400 font-mono">v1.2-prod</span>
              </div>
              <h1 className="text-xl font-bold text-slate-100 font-display tracking-tight mt-0.5">
                Mobile Money Anomaly Detection System
              </h1>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            {/* Live Status Indicator */}
            <div className="hidden sm:flex items-center gap-2.5 px-3 py-1.5 bg-slate-900/60 border border-slate-800 rounded-xl text-xs text-slate-400 font-mono">
              <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Gateway Stream: Active</span>
            </div>

            {/* EXPERT MODE TOGGLE MECHANISM */}
            <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-slate-900/80 border border-slate-800/80 rounded-2xl self-stretch sm:self-auto shadow-sm">
              <div className="text-left">
                <span className="text-[10px] font-mono font-bold text-slate-400 block uppercase tracking-wide">Developer Mode</span>
                <span className="text-[9px] text-slate-500 block">Math & GCP Pipeline</span>
              </div>
              <button
                role="switch"
                aria-checked={isExpertMode}
                onClick={() => handleToggleExpertMode(!isExpertMode)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  isExpertMode ? 'bg-amber-500' : 'bg-slate-800'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-slate-950 shadow-lg ring-0 transition duration-200 ease-in-out ${
                    isExpertMode ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>

        </div>
      </header>

      {/* 2. TABBED COGNITIVE SECTOR BAR */}
      <div className="bg-slate-950/60 border-b border-slate-900 py-3 px-6 sticky top-[73px] z-40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto space-y-3">
          
          {/* Main Business-Centric Row */}
          <div className="flex items-center justify-between gap-4 overflow-x-auto scrollbar-none py-1">
            <div className="flex items-center gap-2.5">
              <button
                onClick={() => setActiveWorkspace('dashboard')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium font-mono border transition-all shrink-0 ${
                  activeWorkspace === 'dashboard'
                    ? 'bg-sky-500/10 text-sky-400 border-sky-500/20 shadow-md shadow-sky-500/5'
                    : 'bg-transparent text-slate-400 border-transparent hover:text-slate-200 hover:bg-slate-900/40'
                }`}
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                Executive Dashboard
              </button>

              <button
                onClick={() => setActiveWorkspace('threats')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium font-mono border transition-all shrink-0 ${
                  activeWorkspace === 'threats'
                    ? 'bg-amber-500/10 text-amber-400 border-amber-500/20 shadow-md shadow-amber-500/5'
                    : 'bg-transparent text-slate-400 border-transparent hover:text-slate-200 hover:bg-slate-900/40'
                }`}
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                Threat Intelligence
              </button>

              <button
                onClick={() => setActiveWorkspace('regulations')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium font-mono border transition-all shrink-0 ${
                  activeWorkspace === 'regulations'
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-md shadow-emerald-500/5'
                    : 'bg-transparent text-slate-400 border-transparent hover:text-slate-200 hover:bg-slate-900/40'
                }`}
              >
                <Landmark className="w-3.5 h-3.5" />
                Regulatory & Audit
              </button>

              <button
                onClick={() => setActiveWorkspace('health')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium font-mono border transition-all shrink-0 ${
                  activeWorkspace === 'health'
                    ? 'bg-purple-500/10 text-purple-400 border-purple-500/20 shadow-md shadow-purple-500/5'
                    : 'bg-transparent text-slate-400 border-transparent hover:text-slate-200 hover:bg-slate-900/40'
                }`}
              >
                <Activity className="w-3.5 h-3.5" />
                System Health
              </button>
            </div>

            {/* Small helper indicating expert tabs are unlocked */}
            {isExpertMode && (
              <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/5 border border-amber-500/15 rounded-lg text-[10px] font-mono text-amber-400">
                <Sliders className="w-3 h-3" />
                Technical Core Deep-Dives Unlocked
              </span>
            )}
          </div>

          {/* Expert Technical Sub-navigation row (Conditional Disclosure) */}
          {isExpertMode && (
            <div className="pt-2 border-t border-slate-900 flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest mr-2">
                🔬 Tech deep-dives:
              </span>
              
              <button
                onClick={() => setActiveWorkspace('math')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[11px] font-medium font-mono border transition-all shrink-0 ${
                  activeWorkspace === 'math'
                    ? 'bg-amber-500/10 text-amber-400 border-amber-500/20 shadow-sm'
                    : 'bg-transparent text-slate-500 border-transparent hover:text-slate-300 hover:bg-slate-900/30'
                }`}
              >
                <Calculator className="w-3 h-3" />
                1. Math Foundations
              </button>

              <button
                onClick={() => setActiveWorkspace('features')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[11px] font-medium font-mono border transition-all shrink-0 ${
                  activeWorkspace === 'features'
                    ? 'bg-amber-500/10 text-amber-400 border-amber-500/20 shadow-sm'
                    : 'bg-transparent text-slate-500 border-transparent hover:text-slate-300 hover:bg-slate-900/30'
                }`}
              >
                <TrendingUp className="w-3 h-3" />
                2. Feature Engineering
              </button>

              <button
                onClick={() => setActiveWorkspace('pipeline')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[11px] font-medium font-mono border transition-all shrink-0 ${
                  activeWorkspace === 'pipeline'
                    ? 'bg-amber-500/10 text-amber-400 border-amber-500/20 shadow-sm'
                    : 'bg-transparent text-slate-500 border-transparent hover:text-slate-300 hover:bg-slate-900/30'
                }`}
              >
                <Database className="w-3 h-3" />
                3. Core GCP Pipeline
              </button>

              <button
                onClick={() => setActiveWorkspace('patterns')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[11px] font-medium font-mono border transition-all shrink-0 ${
                  activeWorkspace === 'patterns'
                    ? 'bg-amber-500/10 text-amber-400 border-amber-500/20 shadow-sm'
                    : 'bg-transparent text-slate-500 border-transparent hover:text-slate-300 hover:bg-slate-900/30'
                }`}
              >
                <Boxes className="w-3 h-3" />
                4. Production Patterns
              </button>
            </div>
          )}

        </div>
      </div>

      {/* 3. CORE DISPLAY WORKSPACE CONTAINER */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 md:py-8 space-y-6">
        
        {/* EXECUTIVE DASHBOARD VIEW */}
        {activeWorkspace === 'dashboard' && (
          <ExecutiveDashboard onNavigateToThreats={() => setActiveWorkspace('threats')} />
        )}

        {/* THREAT INTELLIGENCE VIEW (Interactive Gateway Simulator) */}
        {activeWorkspace === 'threats' && (
          <div className="space-y-6">
            <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-5">
              <div className="flex items-start gap-3">
                <Cpu className="w-5 h-5 text-amber-500 shrink-0 mt-0.5 animate-pulse" />
                <div className="space-y-1 text-xs text-slate-400 leading-relaxed">
                  <h3 className="font-semibold text-slate-200 text-sm">Threat Intelligence Operations Deck</h3>
                  <p>
                    Active stream monitoring of Uganda telecommunications network nodes. Identify transactional breaches, test model decision boundary sensitivity to anomalies, and freeze or dispatch suspicious capital corridors immediately.
                  </p>
                </div>
              </div>
            </div>
            <TransactionSimulator />
          </div>
        )}

        {/* REGULATORY AND AUDIT VIEW */}
        {activeWorkspace === 'regulations' && <RegulatoryChecklist />}

        {/* SYSTEM HEALTH VIEW */}
        {activeWorkspace === 'health' && <SystemHealth />}

        {/* TECHNICAL WORKSPACES (UNLOCKED BY EXPERT SWITCH) */}
        {activeWorkspace === 'math' && <MathFoundations />}

        {activeWorkspace === 'features' && <FeatureEngineering />}

        {activeWorkspace === 'pipeline' && <ArchitecturalPipeline />}

        {activeWorkspace === 'patterns' && <ProductionPatterns />}

      </main>

      {/* 4. EXECUTIVE COMPLIANCE STANDARDS FOOTER */}
      <footer className="bg-slate-950 border-t border-slate-900 py-6 px-6 text-center text-xs text-slate-500 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <FileCheck className="w-4 h-4 text-slate-600" />
            <span>Ugandan National Payment Systems (NPS) Act 2020 Compliance Protocol</span>
          </div>
          <div className="flex items-center gap-4 font-mono text-[10px]">
            <span className="flex items-center gap-1">
              <Network className="w-3.5 h-3.5 text-slate-600" />
              Ingress Status: Active
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-slate-600" />
              UTC Timestamp: 2026-07-03
            </span>
          </div>
        </div>
      </footer>

    </div>
  );
}

