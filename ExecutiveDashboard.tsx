import { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  TrendingUp, 
  Clock, 
  AlertOctagon, 
  ArrowUpRight, 
  DollarSign, 
  Users, 
  Activity, 
  Map, 
  Sparkles, 
  ChevronRight, 
  FileText, 
  CheckCircle2, 
  ServerCrash 
} from 'lucide-react';
import { motion } from 'motion/react';

interface ThreatEvent {
  id: string;
  timestamp: string;
  location: string;
  type: string;
  amountUgx: number;
  status: 'BLOCKED' | 'FLAGGED' | 'INVESTIGATING';
}

const INITIAL_THREATS: ThreatEvent[] = [
  { id: 'EV-8841', timestamp: '07:31 AM', location: 'Kampala Central', type: 'Structured Smurfing', amountUgx: 49500 * 8, status: 'BLOCKED' },
  { id: 'EV-8839', timestamp: '06:14 AM', location: 'Gulu District', type: 'Rapid Velocity Spike', amountUgx: 1200000, status: 'BLOCKED' },
  { id: 'EV-8835', timestamp: '03:14 AM', location: 'Kotido (Remote Area)', type: 'Out-of-Hours Cashout', amountUgx: 8500000, status: 'FLAGGED' },
  { id: 'EV-8831', timestamp: '01:55 AM', location: 'Jinja City', type: 'High Fan-Out Mule Ring', amountUgx: 3500000, status: 'BLOCKED' },
];

export default function ExecutiveDashboard({ onNavigateToThreats }: { onNavigateToThreats: () => void }) {
  const [preventedToday, setPreventedToday] = useState(424850000);
  const [blockedCount, setBlockedCount] = useState(142);
  const [activeThreats, setActiveThreats] = useState<ThreatEvent[]>(INITIAL_THREATS);
  
  // Animate counters slightly over time to look live
  useEffect(() => {
    const interval = setInterval(() => {
      setPreventedToday(prev => prev + Math.floor(Math.random() * 250000));
      if (Math.random() > 0.7) {
        setBlockedCount(prev => prev + 1);
        const newEvent: ThreatEvent = {
          id: `EV-${Math.floor(1000 + Math.random() * 9000)}`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          location: ['Kampala Central', 'Entebbe', 'Mbale', 'Kotido', 'Mbarara Town'][Math.floor(Math.random() * 5)],
          type: ['Structured Smurfing', 'Rapid Velocity Spike', 'High Fan-Out Mule Ring', 'Out-of-Hours Cashout'][Math.floor(Math.random() * 4)],
          amountUgx: Math.floor(100000 + Math.random() * 5000000),
          status: Math.random() > 0.2 ? 'BLOCKED' : 'FLAGGED'
        };
        setActiveThreats(prev => [newEvent, ...prev.slice(0, 4)]);
      }
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      
      {/* EXECUTIVE LEVEL OVERVIEW BANNER */}
      <section className="relative overflow-hidden bg-gradient-to-r from-slate-950 via-[#0a1122] to-slate-950 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.05),transparent_40%)]" />
        
        <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6 z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/5 px-2.5 py-0.5 rounded-full border border-emerald-500/10">
                System Active & Guarded
              </span>
              <span className="text-xs text-slate-500 font-mono">Uganda Payment Stream Shield</span>
            </div>
            
            <h1 className="text-2xl md:text-3xl font-bold text-slate-100 font-display tracking-tight">
              Enterprise Executive Command Center
            </h1>
            <p className="text-sm text-slate-400 max-w-2xl leading-relaxed">
              Continuous multi-dimensional protection of mobile wallet corridors. Leveraging advanced Isolation Forest and Deep Autoencoders to preempt cyber threats, fraud syndicates, and money laundering.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <button 
              onClick={onNavigateToThreats}
              className="px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold font-mono text-xs rounded-xl transition-all flex items-center gap-1.5 shadow-lg shadow-amber-500/10 hover:shadow-amber-500/20"
            >
              <Activity className="w-4 h-4" />
              Open Threat Monitor
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* HIGHER-VALUE HIGH-IMPACT METRICS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* KPI 1: Capital Prevented from Theft */}
        <div className="bg-slate-950 border border-slate-900 rounded-2xl p-5 space-y-4 hover:border-slate-800 transition-all shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold">Theft Loss Prevented</span>
            <div className="p-2 rounded-xl bg-emerald-500/5 border border-emerald-500/10 text-emerald-400">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-xl md:text-2xl font-bold font-mono text-emerald-400 block tracking-tight">
              UGX {preventedToday.toLocaleString()}
            </span>
            <span className="text-[10px] text-slate-500 font-mono flex items-center gap-1">
              Est. USD ${(preventedToday / 3700).toLocaleString(undefined, { maximumFractionDigits: 0 })} Value Protected
            </span>
          </div>
        </div>

        {/* KPI 2: Blocked Threats Counter */}
        <div className="bg-slate-950 border border-slate-900 rounded-2xl p-5 space-y-4 hover:border-slate-800 transition-all shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold">Threats Defeated (24h)</span>
            <div className="p-2 rounded-xl bg-amber-500/5 border border-amber-500/10 text-amber-500">
              <AlertOctagon className="w-4 h-4" />
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-xl md:text-2xl font-bold font-mono text-slate-200 block tracking-tight">
              {blockedCount} Incidents
            </span>
            <span className="text-[10px] text-emerald-400 font-mono font-semibold">
              100% Automated Auto-containment
            </span>
          </div>
        </div>

        {/* KPI 3: Security Index */}
        <div className="bg-slate-950 border border-slate-900 rounded-2xl p-5 space-y-4 hover:border-slate-800 transition-all shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold">Corridor Security Index</span>
            <div className="p-2 rounded-xl bg-sky-500/5 border border-sky-500/10 text-sky-400">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-xl md:text-2xl font-bold font-mono text-sky-400 block tracking-tight">
              99.85% Secure
            </span>
            <span className="text-[10px] text-slate-500 font-mono">
              Chebyshev Bounds Audit Threshold Passed
            </span>
          </div>
        </div>

        {/* KPI 4: Audit status */}
        <div className="bg-slate-950 border border-slate-900 rounded-2xl p-5 space-y-4 hover:border-slate-800 transition-all shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold">Regulatory Compliance</span>
            <div className="p-2 rounded-xl bg-purple-500/5 border border-purple-500/10 text-purple-400">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-xl md:text-2xl font-bold font-mono text-slate-200 block tracking-tight">
              BOU Sandbox Ready
            </span>
            <span className="text-[10px] text-purple-400 font-mono font-semibold">
              Explainable AI (XAI) Mapped
            </span>
          </div>
        </div>

      </div>

      {/* CORE COMMAND CONTENT: LIVE THREAT FEED & ROI METRICS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: LIVE THREAT MAP REPRESENTATION (8 Columns) */}
        <div className="lg:col-span-8 bg-slate-950 border border-slate-900 rounded-2xl p-5 space-y-5 shadow-lg flex flex-col h-[480px]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Map className="w-4 h-4 text-amber-500" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200 font-mono">National Wallet Flow Corridors</h3>
            </div>
            <span className="text-[9px] font-mono text-slate-500 uppercase font-semibold">Interactive Spatial Vector</span>
          </div>

          {/* Graphical Map Flow Animation Representation */}
          <div className="flex-1 relative bg-[#040810] border border-slate-900/60 rounded-xl overflow-hidden flex items-center justify-center p-4">
            
            {/* Background cyber grid layout */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#081022_1px,transparent_1px),linear-gradient(to_bottom,#081022_1px,transparent_1px)] bg-[size:2rem_2rem] opacity-30" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-amber-500/5 rounded-full filter blur-[100px] pointer-events-none" />

            {/* Simulated Geographic Nodes representing Uganda major centers */}
            <div className="relative w-full h-full">
              
              {/* Kampala Hub Node */}
              <div className="absolute top-[50%] left-[55%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="relative">
                  <span className="absolute inline-flex h-4 w-4 rounded-full bg-emerald-400 opacity-40 animate-ping" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 border border-slate-950 z-10" />
                </div>
                <span className="text-[10px] font-mono text-slate-400 mt-1 font-semibold">Kampala Hub (MTN/Airtel)</span>
                <span className="text-[8px] font-mono text-slate-600">Active corridor</span>
              </div>

              {/* Jinja Corridor */}
              <div className="absolute top-[45%] left-[75%] flex flex-col items-center">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-[9px] font-mono text-slate-500 mt-0.5">Jinja City</span>
              </div>

              {/* Gulu Node (Threat Blocked) */}
              <div className="absolute top-[20%] left-[40%] flex flex-col items-center">
                <div className="relative">
                  <span className="absolute inline-flex h-4 w-4 rounded-full bg-red-400 opacity-60 animate-ping" />
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500 border border-slate-950 z-10" />
                </div>
                <span className="text-[9px] font-mono text-red-400 mt-0.5 font-bold">Gulu Corridor [BLOCKED]</span>
                <span className="text-[8px] font-mono text-slate-600">Velocity Surge Contained</span>
              </div>

              {/* Mbale Node */}
              <div className="absolute top-[35%] left-[85%] flex flex-col items-center">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-[9px] font-mono text-slate-500 mt-0.5">Mbale Gate</span>
              </div>

              {/* Kotido (Remote Cashout Blocked) */}
              <div className="absolute top-[12%] left-[70%] flex flex-col items-center">
                <div className="relative">
                  <span className="absolute inline-flex h-3 w-3 rounded-full bg-amber-400 opacity-60 animate-ping" />
                  <div className="w-2 h-2 rounded-full bg-amber-500 border border-slate-950 z-10" />
                </div>
                <span className="text-[9px] font-mono text-amber-400 mt-0.5 font-bold">Kotido Spatial Outlier</span>
                <span className="text-[8px] font-mono text-slate-600">Evaluating s-score</span>
              </div>

              {/* Mbarara Node */}
              <div className="absolute top-[75%] left-[30%] flex flex-col items-center">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-[9px] font-mono text-slate-500 mt-0.5">Mbarara Corridor</span>
              </div>

              {/* Animated SVG flows representing streaming transactions */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {/* Kampala to Jinja */}
                <path d="M 400 180 Q 450 160 520 160" fill="none" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4 4" className="animate-[dash_10s_linear_infinite]" />
                {/* Kampala to Mbarara */}
                <path d="M 400 180 Q 320 220 220 270" fill="none" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4 4" className="animate-[dash_10s_linear_infinite]" />
                {/* Kampala to Gulu */}
                <path d="M 400 180 Q 340 120 290 85" fill="none" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4 4" className="animate-[dash_10s_linear_infinite]" />
                {/* Kampala to Kotido */}
                <path d="M 400 180 Q 430 100 495 55" fill="none" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="4 4" className="animate-[dash_10s_linear_infinite]" />
              </svg>

              {/* Tech Stats overlaying the Map */}
              <div className="absolute bottom-3 left-3 bg-slate-950/90 border border-slate-800/80 rounded-lg p-2.5 max-w-xs space-y-1 backdrop-blur-md">
                <span className="text-[8px] font-mono text-slate-500 block uppercase font-bold">Real-time Vector Analysis</span>
                <div className="flex justify-between gap-4 font-mono text-[9px] text-slate-400">
                  <span>Velocity count standard deviation:</span>
                  <span className="text-slate-200">&sigma; &lt; 1.45</span>
                </div>
                <div className="flex justify-between gap-4 font-mono text-[9px] text-slate-400">
                  <span>Autoencoder validation mean:</span>
                  <span className="text-slate-200">&mu; &approx; 0.42</span>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* RIGHT COLUMN: EXECUTIVE INSIGHTS & THREAT HISTORY SUMMARY (4 Columns) */}
        <div className="lg:col-span-4 bg-slate-950 border border-slate-900 rounded-2xl p-5 space-y-5 shadow-lg flex flex-col h-[480px]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-200 font-mono">Recent Threat Mitigation</span>
            <span className="text-[10px] text-amber-500 font-mono flex items-center gap-1 font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              Live Stream
            </span>
          </div>

          {/* Quick Threat Feed Summary List */}
          <div className="flex-1 overflow-y-auto space-y-2.5 pr-1 scrollbar-thin">
            {activeThreats.map((event, index) => (
              <div 
                key={event.id + index} 
                className="p-3 bg-slate-900/40 border border-slate-900 rounded-xl flex items-center justify-between gap-3 text-xs"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-slate-400 font-bold">{event.id}</span>
                    <span className="text-slate-600">•</span>
                    <span className="text-slate-500 font-mono text-[10px]">{event.timestamp}</span>
                  </div>
                  
                  <span className="font-semibold block text-slate-200">{event.type}</span>
                  <span className="text-[10px] text-slate-400 block">{event.location}</span>
                </div>

                <div className="text-right">
                  <span className="font-mono text-slate-300 font-bold block">
                    UGX {event.amountUgx.toLocaleString()}
                  </span>
                  
                  <span className={`text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded-md mt-1 inline-block border ${
                    event.status === 'BLOCKED'
                      ? 'bg-red-500/10 text-red-400 border-red-500/20'
                      : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                  }`}>
                    {event.status}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* ROI Metric Stats Footer inside this card */}
          <div className="border-t border-slate-900 pt-3.5 space-y-2 text-[11px] leading-relaxed text-slate-500">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">Total Incidents Blocked:</span>
              <span className="font-mono font-bold text-slate-200">{blockedCount}</span>
            </div>
            <p className="text-[10px]">
              Avg. human incident review time reduced from <strong>24 minutes</strong> to <strong>14 seconds</strong> via automated explainable natural language statements.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
