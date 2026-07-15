import { useState, useEffect } from 'react';
import { 
  Server, 
  Cpu, 
  Database, 
  CloudLightning, 
  Activity, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  ArrowRight, 
  Terminal, 
  RefreshCw, 
  Zap, 
  Layers 
} from 'lucide-react';
import { motion } from 'motion/react';

interface GCPService {
  name: string;
  role: string;
  status: 'OPERATIONAL' | 'DEGRADED' | 'MAINTENANCE';
  latencyMs: number;
  throughput: string;
  load: number;
}

export default function SystemHealth() {
  const [timestamp, setTimestamp] = useState<string>(new Date().toLocaleTimeString());
  const [pipelineLatency, setPipelineLatency] = useState<number>(42);
  const [queueDepth, setQueueDepth] = useState<number>(0);
  const [activeWorkers, setActiveWorkers] = useState<number>(12);
  
  const [gcpServices, setGcpServices] = useState<GCPService[]>([
    { name: 'Cloud Run Ingress', role: 'Real-time API entry gateway & Router', status: 'OPERATIONAL', latencyMs: 8, throughput: '1,420 txn/sec', load: 12 },
    { name: 'Cloud Pub/Sub Queue', role: 'Message broker and stream decoupling', status: 'OPERATIONAL', latencyMs: 3, throughput: '2.4 MB/sec', load: 8 },
    { name: 'Cloud Run Inference Engine', role: 'Isolation Forest & Autoencoder models', status: 'OPERATIONAL', latencyMs: 24, throughput: '1,420 inf/sec', load: 28 },
    { name: 'Cloud Spanner', role: 'High-availability ledger & account hub', status: 'OPERATIONAL', latencyMs: 5, throughput: '450 write/sec', load: 18 },
    { name: 'BigQuery Data Warehouse', role: 'Offline retraining and trend auditing', status: 'OPERATIONAL', latencyMs: 125, throughput: 'Batch load (hourly)', load: 4 }
  ]);

  // Simulate subtle system metrics fluctuating in real-time
  useEffect(() => {
    const interval = setInterval(() => {
      setTimestamp(new Date().toLocaleTimeString());
      setPipelineLatency(prev => {
        const delta = Math.floor(Math.random() * 6) - 3;
        const next = prev + delta;
        return next < 30 ? 30 : next > 55 ? 55 : next;
      });
      setQueueDepth(Math.floor(Math.random() * 4));
      
      setGcpServices(prev => 
        prev.map(service => {
          if (service.name.includes('Inference')) {
            const nextLatency = service.latencyMs + (Math.floor(Math.random() * 4) - 2);
            const nextLoad = Math.floor(Math.random() * 8) + 24;
            return { ...service, latencyMs: nextLatency, load: nextLoad };
          }
          if (service.name.includes('Ingress')) {
            const nextLatency = service.latencyMs + (Math.floor(Math.random() * 2) - 1);
            return { ...service, latencyMs: nextLatency < 5 ? 5 : nextLatency };
          }
          return service;
        })
      );
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      
      {/* SECTION HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-100 font-display">System Health & Telemetry</h2>
          <p className="text-sm text-slate-400 mt-1">
            Real-time pipeline monitoring, network stream latency indicators, and Google Cloud platform health vectors.
          </p>
        </div>
        
        <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
          <Clock className="w-4 h-4 text-slate-600" />
          <span>Last Telemetry Sync: </span>
          <span className="text-slate-300 font-semibold">{timestamp}</span>
        </div>
      </div>

      {/* CORE LATENCY AND PIPELINE METRICS CONTAINER */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        
        {/* End-to-End Latency */}
        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-900 space-y-3">
          <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold block">Stream Inference Latency</span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-bold font-mono text-sky-400">{pipelineLatency} ms</span>
            <span className="text-[10px] text-slate-500">Total Pipeline</span>
          </div>
          <div className="w-full bg-slate-900 h-1 rounded-full overflow-hidden">
            <div className="bg-sky-400 h-full rounded-full" style={{ width: `${(pipelineLatency / 100) * 100}%` }} />
          </div>
          <span className="text-[10px] text-slate-500 block font-mono">BOU Regulatory SLA Ceiling &lt; 250ms</span>
        </div>

        {/* Pipeline Uptime */}
        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-900 space-y-3">
          <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold block">Gateway System Uptime</span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-bold font-mono text-emerald-400">99.998%</span>
            <span className="text-[10px] text-slate-500">Continuous</span>
          </div>
          <div className="w-full bg-slate-900 h-1 rounded-full overflow-hidden">
            <div className="bg-emerald-400 h-full rounded-full" style={{ width: '99.9%' }} />
          </div>
          <span className="text-[10px] text-slate-500 block font-mono">Multi-region regional ledger backup</span>
        </div>

        {/* Message Broker Queue Depth */}
        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-900 space-y-3">
          <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold block">Pub/Sub Queue Backlog</span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-bold font-mono text-slate-200">{queueDepth} txn</span>
            <span className="text-[10px] text-slate-500">Decoupled queue</span>
          </div>
          <div className="w-full bg-slate-900 h-1 rounded-full overflow-hidden">
            <div className="bg-slate-400 h-full rounded-full" style={{ width: `${(queueDepth / 10) * 100}%` }} />
          </div>
          <span className="text-[10px] text-emerald-400 font-mono font-semibold">Zero messages dropped today</span>
        </div>

        {/* Server worker count */}
        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-900 space-y-3">
          <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold block">Auto-scaling Micro-nodes</span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-bold font-mono text-slate-200">{activeWorkers} Nodes</span>
            <span className="text-[10px] text-slate-500">Active</span>
          </div>
          <div className="w-full bg-slate-900 h-1 rounded-full overflow-hidden">
            <div className="bg-amber-400 h-full rounded-full" style={{ width: '40%' }} />
          </div>
          <span className="text-[10px] text-slate-500 block font-mono">CPU-based load balancing (GCP Run)</span>
        </div>

      </div>

      {/* DETAILED GCP MICROSERVICES HEALTH MAP */}
      <div className="bg-slate-950 border border-slate-900 rounded-2xl p-5 space-y-4 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-sky-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-200 font-mono">Cloud Service Orchestration Matrix</span>
          </div>
          <span className="text-[10px] text-slate-500 font-mono">Decoupled Architecture Status</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-900/60 text-slate-500 font-mono border-b border-slate-900">
                <th className="p-3.5 font-semibold">GCP Service Component</th>
                <th className="p-3.5 font-semibold">Decoupled Functional Role</th>
                <th className="p-3.5 font-semibold">Status</th>
                <th className="p-3.5 font-semibold">Network Latency</th>
                <th className="p-3.5 font-semibold">Load Factor</th>
                <th className="p-3.5 font-semibold">Throughput Metric</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900 text-slate-300">
              {gcpServices.map((service) => (
                <tr key={service.name} className="hover:bg-slate-900/20 transition-all">
                  <td className="p-3.5 font-mono font-bold text-slate-200 flex items-center gap-2">
                    <Server className="w-3.5 h-3.5 text-slate-500" />
                    {service.name}
                  </td>
                  <td className="p-3.5 text-slate-400">{service.role}</td>
                  <td className="p-3.5">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {service.status}
                    </span>
                  </td>
                  <td className="p-3.5 font-mono font-bold text-sky-400">
                    {service.latencyMs} ms
                  </td>
                  <td className="p-3.5">
                    <div className="flex items-center gap-2">
                      <div className="w-12 bg-slate-900 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-sky-400 h-full rounded-full" style={{ width: `${service.load}%` }} />
                      </div>
                      <span className="font-mono text-[10px] text-slate-500">{service.load}%</span>
                    </div>
                  </td>
                  <td className="p-3.5 font-mono text-slate-400 text-[11px]">{service.throughput}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* GCP FLOW SCHEMATIC DIAGRAM AND METRIC LOGS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Schematic Flow card */}
        <div className="bg-slate-950 border border-slate-900 rounded-2xl p-5 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-200 font-mono block">Data Pipelines & Decoupled Latency Flow</span>
          
          <div className="p-4 bg-slate-900/30 border border-slate-900 rounded-xl space-y-4">
            <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
              <span className="flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                Input Transactions
              </span>
              <span>Cloud Run Ingress (8ms)</span>
            </div>
            
            <div className="flex justify-center text-slate-600">
              <ArrowRight className="w-4 h-4 rotate-90" />
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
              <span className="flex items-center gap-1">
                <Activity className="w-3.5 h-3.5 text-sky-400" />
                Stream decoupling Queue
              </span>
              <span>Pub/Sub Buffer (3ms)</span>
            </div>

            <div className="flex justify-center text-slate-600">
              <ArrowRight className="w-4 h-4 rotate-90" />
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
              <span className="flex items-center gap-1">
                <Cpu className="w-3.5 h-3.5 text-amber-500" />
                Isolation Forest Multi-threading
              </span>
              <span>Inference Engine (24ms)</span>
            </div>

            <div className="flex justify-center text-slate-600">
              <ArrowRight className="w-4 h-4 rotate-90" />
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
              <span className="flex items-center gap-1">
                <Database className="w-3.5 h-3.5 text-purple-400" />
                Committed Ledgers & Audits
              </span>
              <span>Cloud Spanner Core (5ms)</span>
            </div>
          </div>
        </div>

        {/* Real-time Logger Console Terminal */}
        <div className="bg-slate-950 border border-slate-900 rounded-2xl p-5 space-y-3 flex flex-col h-[280px]">
          <div className="flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5 text-amber-500" />
              <span className="text-xs font-bold uppercase tracking-wider text-slate-200 font-mono">Live Ingress Stream Terminal</span>
            </div>
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
          </div>

          <div className="flex-1 bg-[#040810] border border-slate-900 p-3 rounded-xl font-mono text-[10px] text-slate-400 overflow-y-auto space-y-1.5 scrollbar-thin">
            <div>[07:58:48] [INFO] Pipeline sync initiated...</div>
            <div>[07:58:49] [SYS] Auto-scaled Ingress to 12 active workers.</div>
            <div>[07:58:50] [MODEL] Isolation forest weights mapped with Cheby bounds check.</div>
            <div>[07:58:52] [INGRESS] Polling active Uganda telecommunication money nodes.</div>
            <div>[07:58:55] [SYS] Spanner commit throughput: 450 write/sec, latency: 5ms.</div>
            <div>[07:58:58] [INFO] Explainable AI natural language generator online.</div>
            <div>[07:59:02] [SEC] Threat intelligence signature stream active and healthy.</div>
          </div>
        </div>

      </div>

    </div>
  );
}
