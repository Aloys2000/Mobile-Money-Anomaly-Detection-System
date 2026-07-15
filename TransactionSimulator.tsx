import { useState, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  AlertOctagon, 
  ShieldAlert, 
  CheckCircle2, 
  RefreshCw, 
  ArrowRight, 
  Info, 
  Eye, 
  ShieldCheck, 
  ShieldX, 
  Sliders, 
  Activity, 
  Lock, 
  Check, 
  ExternalLink,
  ChevronRight,
  Radio,
  FileText
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MobileMoneyTransaction } from '../types';

// Seed realistic Ugandan locations and names
const LOCATIONS = ['Kampala Central', 'Gulu District', 'Mbarara Town', 'Jinja City', 'Entebbe', 'Arua Municipality', 'Kotido', 'Mbale'];
const DEVICE_FINGERPRINTS = ['dev_android_v11_mtn', 'dev_ios_v16_airtel', 'dev_trans_tecno_a5', 'dev_infinix_hot10', 'dev_samsung_a12'];

// Helper to generate a random normal transaction
const generateNormalTransaction = (index: number): MobileMoneyTransaction => {
  const amount = Math.floor(Math.random() * 450000) + 15000; // UGX 15k to 465k
  const network = Math.random() > 0.4 ? 'MTN Mobile Money' : 'Airtel Money';
  const senderId = `2567${Math.floor(Math.random() * 8) + 1}${Math.floor(Math.random() * 8999999) + 1000000}`;
  const recipientId = `2567${Math.floor(Math.random() * 8) + 1}${Math.floor(Math.random() * 8999999) + 1000000}`;
  
  // Normal velocity features
  const velCount = Math.floor(Math.random() * 3) + 1; // 1-3 transactions
  const velVol = amount * velCount;
  const fanIn = Math.random() > 0.9 ? 2 : 1;
  const fanOut = Math.random() > 0.9 ? 2 : 1;

  // Expected scores for normal transactions
  const ifForestScore = 0.2 + Math.random() * 0.25; // Normal score in [0.2, 0.45]
  const aeLoss = 0.1 + Math.random() * 0.8; // Normal loss in [0.1, 0.9]

  return {
    id: `TX-${Date.now()}-${index}`,
    timestamp: new Date().toLocaleTimeString(),
    senderMsisdn: senderId,
    recipientMsisdn: recipientId,
    amountUgx: amount,
    network,
    location: LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)],
    deviceFingerprint: DEVICE_FINGERPRINTS[Math.floor(Math.random() * DEVICE_FINGERPRINTS.length)],
    velocityTxCount1h: velCount,
    velocityVolume1h: velVol,
    networkFanIn: fanIn,
    networkFanOut: fanOut,
    timeOfInitiation: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    ruleVelocityAlert: false,
    isolationForestScore: ifForestScore,
    autoencoderLoss: aeLoss,
    isAnomalous: false,
    anomalyType: 'None',
    xaiShapValues: {
      amount: 0.05 + Math.random() * 0.1,
      velocityTxCount: 0.05 + Math.random() * 0.1,
      velocityVolume: 0.05 + Math.random() * 0.05,
      fanIn: 0.02 + Math.random() * 0.05,
      fanOut: 0.02 + Math.random() * 0.05,
      timeOfInitiation: 0.01 + Math.random() * 0.05
    }
  };
};

// Helper to generate specific anomalies
const generateAnomaly = (type: 'Structured Smurfing' | 'Rapid Velocity Spike' | 'High Fan-Out Mule Ring' | 'Out-of-Hours Cashout'): MobileMoneyTransaction => {
  const network = Math.random() > 0.5 ? 'MTN Mobile Money' : 'Airtel Money';
  const senderId = `2567${Math.floor(Math.random() * 8) + 1}${Math.floor(Math.random() * 8999999) + 1000000}`;
  const recipientId = `2567${Math.floor(Math.random() * 8) + 1}${Math.floor(Math.random() * 8999999) + 1000000}`;
  
  let amount = 150000;
  let velCount = 1;
  let velVol = 150000;
  let fanIn = 1;
  let fanOut = 1;
  let ruleVelocityAlert = false;
  let ifForestScore = 0.4;
  let aeLoss = 0.5;
  let shap = { amount: 0.1, velocityTxCount: 0.1, velocityVolume: 0.1, fanIn: 0.1, fanOut: 0.1, timeOfInitiation: 0.1 };

  switch (type) {
    case 'Structured Smurfing':
      amount = 49500;
      velCount = 8;
      velVol = amount * velCount;
      fanIn = 1;
      fanOut = 10;
      ifForestScore = 0.72;
      aeLoss = 1.35;
      shap = { amount: 0.12, velocityTxCount: 0.45, velocityVolume: 0.28, fanIn: 0.05, fanOut: 0.48, timeOfInitiation: 0.10 };
      break;
    case 'Rapid Velocity Spike':
      amount = 1200000;
      velCount = 18;
      velVol = amount * velCount;
      ruleVelocityAlert = true;
      ifForestScore = 0.88; 
      aeLoss = 3.42; 
      shap = { amount: 0.35, velocityTxCount: 0.65, velocityVolume: 0.58, fanIn: 0.05, fanOut: 0.10, timeOfInitiation: 0.08 };
      break;
    case 'High Fan-Out Mule Ring':
      amount = 3500000;
      velCount = 1;
      velVol = amount;
      fanIn = 12;
      fanOut = 1;
      ifForestScore = 0.79;
      aeLoss = 2.65;
      shap = { amount: 0.38, velocityTxCount: 0.10, velocityVolume: 0.15, fanIn: 0.68, fanOut: 0.05, timeOfInitiation: 0.12 };
      break;
    case 'Out-of-Hours Cashout':
      amount = 8500000;
      velCount = 2;
      velVol = amount * velCount;
      ifForestScore = 0.83;
      aeLoss = 4.12;
      shap = { amount: 0.62, velocityTxCount: 0.15, velocityVolume: 0.30, fontIn: 0.05, fanOut: 0.05, timeOfInitiation: 0.55 } as any;
      // map incorrect typing to fit
      shap.fanIn = 0.05;
      break;
  }

  return {
    id: `TX-ANOM-${Date.now()}`,
    timestamp: new Date().toLocaleTimeString(),
    senderMsisdn: senderId,
    recipientMsisdn: recipientId,
    amountUgx: amount,
    network,
    location: type === 'Out-of-Hours Cashout' ? 'Kotido (Remote Area)' : LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)],
    deviceFingerprint: 'dev_unknown_jailbroken_node',
    velocityTxCount1h: velCount,
    velocityVolume1h: velVol,
    networkFanIn: fanIn,
    networkFanOut: fanOut,
    timeOfInitiation: type === 'Out-of-Hours Cashout' ? '03:14 AM' : '11:42 AM',
    ruleVelocityAlert,
    isolationForestScore: ifForestScore,
    autoencoderLoss: aeLoss,
    isAnomalous: true,
    anomalyType: type,
    xaiShapValues: shap
  };
};

export default function TransactionSimulator() {
  const [transactions, setTransactions] = useState<MobileMoneyTransaction[]>([]);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [selectedTx, setSelectedTx] = useState<MobileMoneyTransaction | null>(null);
  
  // Dual-mode UI Toggle State
  const [uiMode, setUiMode] = useState<'operator' | 'analyst'>('operator');

  // Action status indicators
  const [caseActionStatus, setCaseActionStatus] = useState<{
    txId: string;
    action: 'approved' | 'rejected' | 'routed';
    timestamp: string;
  } | null>(null);

  // Slider thresholds for Analyst mode
  const [ifThreshold, setIfThreshold] = useState<number>(0.60);
  const [aeThreshold, setAeThreshold] = useState<number>(1.85);

  // Stats
  const [processedCount, setProcessedCount] = useState<number>(0);
  const [blockedCount, setBlockedCount] = useState<number>(0);

  // Feed initial transactions
  useEffect(() => {
    const initialTxs = Array.from({ length: 6 }, (_, i) => generateNormalTransaction(i));
    setTransactions(initialTxs);
    setSelectedTx(initialTxs[0]);
    setProcessedCount(6);
  }, []);

  // Streaming effect
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setTransactions(prev => {
        const newTx = generateNormalTransaction(prev.length);
        const updatedList = [newTx, ...prev.slice(0, 49)];
        
        if (!selectedTx) {
          setSelectedTx(newTx);
        }
        
        setProcessedCount(c => c + 1);
        return updatedList;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [isPlaying, selectedTx]);

  // Handle anomaly injection
  const injectAnomaly = (type: 'Structured Smurfing' | 'Rapid Velocity Spike' | 'High Fan-Out Mule Ring' | 'Out-of-Hours Cashout') => {
    const newAnomaly = generateAnomaly(type);
    setTransactions(prev => [newAnomaly, ...prev.slice(0, 49)]);
    setSelectedTx(newAnomaly);
    setProcessedCount(c => c + 1);
    setBlockedCount(c => c + 1);
    // Clear any past action state
    setCaseActionStatus(null);
  };

  // Evaluate anomaly based on thresholds
  const evaluateAnomalyStatus = (tx: MobileMoneyTransaction) => {
    const isVelocityBreach = tx.ruleVelocityAlert;
    const isIfBreach = tx.isolationForestScore >= ifThreshold;
    const isAeBreach = tx.autoencoderLoss >= aeThreshold;
    
    return {
      isVelocityBreach,
      isIfBreach,
      isAeBreach,
      isAnomalous: isVelocityBreach || isIfBreach || isAeBreach
    };
  };

  // Convert technical features into high-level business indicators (KEY RISK INDICATORS)
  const getSemanticRiskIndicators = (tx: MobileMoneyTransaction) => {
    const evaluation = evaluateAnomalyStatus(tx);
    const indicators: { label: string; severity: 'high' | 'medium' | 'low'; details: string }[] = [];

    if (evaluation.isVelocityBreach) {
      indicators.push({
        label: "High-Risk Velocity Alert",
        severity: "high",
        details: `Sub-hourly frequency (${tx.velocityTxCount1h} attempts/hr) breached Uganda regulatory ceiling limits.`
      });
    } else if (tx.velocityTxCount1h > 4) {
      indicators.push({
        label: "Escalated Account Frequency",
        severity: "medium",
        details: "Repeated transactions within a 60-minute window departing from average wallet baseline."
      });
    }

    if (evaluation.isAeBreach) {
      indicators.push({
        label: "Atypical Transaction Pattern Detected",
        severity: "high",
        details: "Multi-dimensional structural deviation in device, location context, or transfer parameters."
      });
    }

    // Checking SHAP indicators for specific features
    if (tx.xaiShapValues.amount > 0.45) {
      indicators.push({
        label: "Extreme Volume Discrepancy",
        severity: "high",
        details: `Transaction amount (UGX ${tx.amountUgx.toLocaleString()}) represents an outlier spike in historic node volume.`
      });
    }

    if (tx.xaiShapValues.fanIn > 0.45) {
      indicators.push({
        label: "High Convergence Hub Flow",
        severity: "high",
        details: `Convergent branching. Account is acting as a recipient sink for multiple disparate active nodes (${tx.networkFanIn} sources).`
      });
    }

    if (tx.xaiShapValues.fanOut > 0.45) {
      indicators.push({
        label: "Suspicious Mule Ring Layering",
        severity: "high",
        details: `Rapid distributive dispersals. Fund dispersion structure directed to ${tx.networkFanOut} target mobile accounts simultaneously.`
      });
    }

    if (tx.xaiShapValues.timeOfInitiation > 0.4) {
      indicators.push({
        label: "Anomalous Temporal Window",
        severity: "medium",
        details: `Unusual transaction schedule (${tx.timeOfInitiation}) paired with location coordinate shift.`
      });
    }

    if (indicators.length === 0) {
      indicators.push({
        label: "Standard Transaction Pattern",
        severity: "low",
        details: "Transaction signatures reflect standard, safe user activity behaviors."
      });
    }

    return indicators;
  };

  const handleOperatorAction = (action: 'approved' | 'rejected' | 'routed') => {
    if (!selectedTx) return;
    setCaseActionStatus({
      txId: selectedTx.id,
      action,
      timestamp: new Date().toLocaleTimeString()
    });

    if (action === 'rejected' || action === 'routed') {
      // Simulate action reflecting in status
    }
  };

  const currentEvaluation = selectedTx ? evaluateAnomalyStatus(selectedTx) : null;
  const isCurrentlyAnomalous = currentEvaluation ? currentEvaluation.isAnomalous : false;

  return (
    <div className="space-y-6">
      
      {/* 1. STATUS-FIRST GLOBAL HEALTH HEADER */}
      <section className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="relative">
            <span className={`absolute inline-flex h-full w-full rounded-full opacity-40 animate-ping ${
              isCurrentlyAnomalous ? 'bg-red-500' : 'bg-emerald-500'
            }`} />
            <div className={`relative flex items-center justify-center p-3 rounded-xl border ${
              isCurrentlyAnomalous 
                ? 'bg-red-950/40 border-red-500/20 text-red-400' 
                : 'bg-emerald-950/40 border-emerald-500/20 text-emerald-400'
            }`}>
              {isCurrentlyAnomalous ? <ShieldAlert className="w-5 h-5" /> : <ShieldCheck className="w-5 h-5" />}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold">Network State</span>
              <span className="w-1.5 h-1.5 rounded-full bg-slate-700" />
              <span className="text-[10px] font-mono text-slate-400">Uganda Gateway Stream</span>
            </div>
            
            <h2 className="text-lg font-bold text-slate-100 font-display mt-0.5">
              {isCurrentlyAnomalous ? (
                <span className="text-red-400">Action Required: Anomaly Isolation Needed</span>
              ) : (
                <span className="text-emerald-400">Network Operational: Continuous Monitoring Active</span>
              )}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Analyzing telecommunication money nodes across 8 Uganda districts in real-time.
            </p>
          </div>
        </div>

        {/* Dual-Mode UI Toggle Switch */}
        <div className="flex flex-col items-end gap-1.5 self-stretch md:self-auto shrink-0">
          <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">Select Dashboard Tier</span>
          <div className="flex bg-slate-950 border border-slate-800/80 p-1 rounded-xl w-full md:w-auto">
            <button
              onClick={() => setUiMode('operator')}
              className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-medium font-mono transition-all ${
                uiMode === 'operator'
                  ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Radio className="w-3.5 h-3.5" />
              Operator Mode
            </button>
            <button
              onClick={() => setUiMode('analyst')}
              className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-medium font-mono transition-all ${
                uiMode === 'analyst'
                  ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              Analyst Mode
            </button>
          </div>
        </div>
      </section>

      {/* 2. DYNAMIC WORKSPACE GRID */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        
        {/* LEFT COMPONENT: LIVE TRANSACTION MONITOR */}
        <div className="xl:col-span-7 flex flex-col h-[650px] bg-slate-900/40 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
          
          <div className="bg-slate-900/60 border-b border-slate-800 px-5 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </span>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200 font-mono">Live Transaction Gateway Stream</h3>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800/80 hover:bg-slate-700 text-slate-200 text-[11px] rounded-lg border border-slate-700/80 font-medium transition-all font-mono"
              >
                {isPlaying ? <Pause className="w-3 h-3 text-amber-400" /> : <Play className="w-3 h-3 text-emerald-400" />}
                {isPlaying ? 'Pause Feed' : 'Resume Feed'}
              </button>
              <button
                onClick={() => {
                  const clean = Array.from({ length: 6 }, (_, i) => generateNormalTransaction(i));
                  setTransactions(clean);
                  setSelectedTx(clean[0]);
                  setProcessedCount(6);
                  setBlockedCount(0);
                  setCaseActionStatus(null);
                }}
                className="p-1.5 border border-slate-800 hover:bg-slate-800 rounded-lg text-slate-400 transition-colors"
                title="Flush / Clear stream"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-3 border-b border-slate-800 divide-x divide-slate-800 bg-slate-950/40 text-center py-3">
            <div>
              <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 block">Nodes Evaluated</span>
              <span className="text-base font-bold font-mono text-slate-300 mt-0.5">{processedCount}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 block">Risk Incidents</span>
              <span className="text-base font-bold font-mono text-amber-500 mt-0.5">{blockedCount}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 block">Anomaly Density</span>
              <span className="text-base font-bold font-mono text-sky-400 mt-0.5">
                {processedCount > 0 ? ((blockedCount / processedCount) * 100).toFixed(1) : '0.0'}%
              </span>
            </div>
          </div>

          {/* Injection Action Drawer with high operational abstraction labels */}
          <div className="bg-slate-950 border-b border-slate-800 p-4">
            <span className="text-slate-400 font-mono text-[10px] font-bold uppercase tracking-wider block mb-2.5">
              Simulate Network Threat Vectors (Inject Scenarios)
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <button
                onClick={() => injectAnomaly('Structured Smurfing')}
                className="px-3 py-2 bg-red-500/5 border border-red-500/10 hover:bg-red-500/10 text-red-400 rounded-xl transition-all text-left flex flex-col justify-between group"
              >
                <span className="font-bold text-[10px] uppercase tracking-wide group-hover:text-red-300">1. Smurfing Route</span>
                <span className="text-[9px] opacity-75 mt-0.5">Evading BOU Reporting Limits</span>
              </button>
              <button
                onClick={() => injectAnomaly('Rapid Velocity Spike')}
                className="px-3 py-2 bg-red-500/5 border border-red-500/10 hover:bg-red-500/10 text-red-400 rounded-xl transition-all text-left flex flex-col justify-between group"
              >
                <span className="font-bold text-[10px] uppercase tracking-wide group-hover:text-red-300">2. Velocity Burst</span>
                <span className="text-[9px] opacity-75 mt-0.5">High-freq Wallet takeover</span>
              </button>
              <button
                onClick={() => injectAnomaly('High Fan-Out Mule Ring')}
                className="px-3 py-2 bg-red-500/5 border border-red-500/10 hover:bg-red-500/10 text-red-400 rounded-xl transition-all text-left flex flex-col justify-between group"
              >
                <span className="font-bold text-[10px] uppercase tracking-wide group-hover:text-red-300">3. Mule Ring Hub</span>
                <span className="text-[9px] opacity-75 mt-0.5">Convergent payout network</span>
              </button>
              <button
                onClick={() => injectAnomaly('Out-of-Hours Cashout')}
                className="px-3 py-2 bg-red-500/5 border border-red-500/10 hover:bg-red-500/10 text-red-400 rounded-xl transition-all text-left flex flex-col justify-between group"
              >
                <span className="font-bold text-[10px] uppercase tracking-wide group-hover:text-red-300">4. Spatial Outlier</span>
                <span className="text-[9px] opacity-75 mt-0.5">Late-night remote withdrawal</span>
              </button>
            </div>
          </div>

          {/* List Feed with Custom Entrance Transitions */}
          <div className="flex-1 overflow-y-auto p-4 space-y-2.5 scrollbar-thin">
            <AnimatePresence initial={false}>
              {transactions.map((tx) => {
                const evaluation = evaluateAnomalyStatus(tx);
                const isSelected = selectedTx?.id === tx.id;
                
                return (
                  <motion.div
                    key={tx.id}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, height: 0 }}
                    onClick={() => {
                      setSelectedTx(tx);
                      if (caseActionStatus?.txId !== tx.id) {
                        setCaseActionStatus(null);
                      }
                    }}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                      isSelected 
                        ? 'bg-slate-800/60 border-amber-500/40 shadow-md shadow-amber-500/5' 
                        : evaluation.isAnomalous
                          ? 'bg-red-950/10 border-red-500/20 hover:bg-red-950/20'
                          : 'bg-slate-950/30 border-slate-900 hover:bg-slate-900/10'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="shrink-0">
                        {evaluation.isAnomalous ? (
                          <div className="p-2 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400">
                            <AlertOctagon className="w-4 h-4" />
                          </div>
                        ) : (
                          <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                            <CheckCircle2 className="w-4 h-4" />
                          </div>
                        )}
                      </div>

                      <div className="min-w-0 text-xs">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-slate-300 font-bold">
                            {tx.senderMsisdn}
                          </span>
                          <ArrowRight className="w-3 h-3 text-slate-600" />
                          <span className="font-mono text-slate-400">
                            {tx.recipientMsisdn}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 mt-1.5 text-[10px] text-slate-500 font-mono">
                          <span>{tx.timestamp}</span>
                          <span>•</span>
                          <span>{tx.location}</span>
                          <span>•</span>
                          <span className={`font-semibold ${tx.network === 'MTN Mobile Money' ? 'text-yellow-500/80' : 'text-red-400/80'}`}>
                            {tx.network}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="font-mono text-slate-200 font-bold text-xs block">
                        UGX {tx.amountUgx.toLocaleString()}
                      </span>
                      <span className={`text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-md mt-1 inline-block border ${
                        evaluation.isAnomalous 
                          ? 'bg-red-500/10 text-red-400 border-red-500/20' 
                          : 'bg-slate-800 text-slate-500 border-slate-700/60'
                      }`}>
                        {evaluation.isAnomalous ? tx.anomalyType.replace("Out-of-Hours", "Temporal") : 'Normal Profile'}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* RIGHT COMPONENT: DETAILED SEC OPERATIONS CENTER DESK */}
        <div className="xl:col-span-5 flex flex-col h-[650px] bg-slate-900/40 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
          
          <div className="bg-slate-900/60 border-b border-slate-800 px-5 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4 text-amber-500" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200 font-mono">SOC Case Auditor Desk</h3>
            </div>
            
            <span className="text-[10px] font-mono px-2.5 py-1 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 uppercase font-bold">
              {uiMode === 'operator' ? 'Operator Workspace' : 'Analyst Workspace'}
            </span>
          </div>

          {selectedTx ? (
            <div className="flex-1 overflow-y-auto p-5 space-y-5 text-xs leading-relaxed text-slate-300 scrollbar-thin">
              
              {/* Core Case Header Card */}
              <div className="p-4 bg-slate-950 border border-slate-900 rounded-2xl space-y-3">
                <div className="flex items-center justify-between border-b border-slate-900 pb-2">
                  <span className="text-slate-500 text-[10px] uppercase font-mono tracking-wider font-bold">In-Audit Incident Identifier</span>
                  <span className="font-mono text-[10px] text-amber-500 font-bold bg-amber-500/5 px-2.5 py-0.5 rounded border border-amber-500/10">{selectedTx.id}</span>
                </div>
                
                <div className="grid grid-cols-2 gap-x-4 gap-y-3.5 text-xs">
                  <div>
                    <span className="text-slate-500 block text-[9px] uppercase tracking-wide font-bold">Sender Node</span>
                    <span className="font-mono text-slate-200 font-semibold">{selectedTx.senderMsisdn}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[9px] uppercase tracking-wide font-bold">Recipient Node</span>
                    <span className="font-mono text-slate-200 font-semibold">{selectedTx.recipientMsisdn}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[9px] uppercase tracking-wide font-bold">Capital Volume</span>
                    <span className="font-mono text-slate-100 font-bold">UGX {selectedTx.amountUgx.toLocaleString()}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[9px] uppercase tracking-wide font-bold">Device Profile</span>
                    <span className="font-mono text-slate-400">
                      {isCurrentlyAnomalous ? "Unrecognized Jailbroken Node" : "Verified Android MTN Base"}
                    </span>
                  </div>
                </div>
              </div>

              {/* TWO TIER IMPLEMENTATION: OPERATOR MODE (Default UI Abstraction) */}
              {uiMode === 'operator' && (
                <div className="space-y-5">
                  
                  {/* Status Indicator */}
                  <div className="space-y-2">
                    <span className="text-slate-400 font-mono text-[10px] font-bold uppercase tracking-wider block">Decision Safety State</span>
                    <div className={`p-4 rounded-xl border flex items-center gap-3.5 ${
                      isCurrentlyAnomalous
                        ? 'bg-red-500/10 border-red-500/20 text-red-400 animate-pulse'
                        : 'bg-emerald-500/5 border-emerald-500/15 text-emerald-400'
                    }`}>
                      {isCurrentlyAnomalous ? (
                        <ShieldX className="w-6 h-6 shrink-0 text-red-400" />
                      ) : (
                        <ShieldCheck className="w-6 h-6 shrink-0 text-emerald-400" />
                      )}
                      <div>
                        <h4 className="font-bold text-slate-100">
                          {isCurrentlyAnomalous ? "SUSPICIOUS ACTIVITY: FLAG SET" : "CLEARED: COMPLIANT PROFILE"}
                        </h4>
                        <p className="text-[10px] text-slate-400 mt-0.5">
                          {isCurrentlyAnomalous 
                            ? "Incident displays severe structural deviations from typical mobile wallet behavior." 
                            : "No multi-dimensional deviations detected. Safe for automated regional settlement."}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* 3. SEMANTIC TRANSLATION OF RISKS */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400 font-mono text-[10px] font-bold uppercase tracking-wider block">Key Risk Indicators (Explainable AI)</span>
                      <span className="text-[9px] text-slate-500 font-mono">Decoupled Semantic Engine</span>
                    </div>

                    <div className="space-y-2.5">
                      {getSemanticRiskIndicators(selectedTx).map((indicator, index) => (
                        <div 
                          key={index} 
                          className={`p-3.5 rounded-xl border flex items-start gap-3 transition-all ${
                            indicator.severity === 'high' 
                              ? 'bg-red-950/20 border-red-950 text-red-400' 
                              : indicator.severity === 'medium'
                                ? 'bg-amber-950/10 border-amber-950/50 text-amber-400'
                                : 'bg-slate-950/30 border-slate-900 text-slate-400'
                          }`}
                        >
                          <div className="mt-0.5">
                            {indicator.severity === 'high' ? (
                              <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
                            ) : indicator.severity === 'medium' ? (
                              <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                            ) : (
                              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            )}
                          </div>
                          <div>
                            <span className="font-bold block text-slate-200">{indicator.label}</span>
                            <span className="text-[10px] text-slate-400 block mt-0.5 leading-relaxed">{indicator.details}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Operational Interactive Actions (Approve / Reject / Route) */}
                  <div className="space-y-3">
                    <span className="text-slate-400 font-mono text-[10px] font-bold uppercase tracking-wider block">Resolve Incident Action Desk</span>
                    
                    {caseActionStatus?.txId === selectedTx.id ? (
                      <div className="bg-slate-950/80 p-4 border border-slate-900 rounded-xl flex items-center gap-3 text-emerald-400">
                        <Check className="w-5 h-5" />
                        <div>
                          <span className="font-bold block text-slate-200 capitalize">Case Resolved: {caseActionStatus.action}</span>
                          <span className="text-[10px] text-slate-500">
                            Auditor decision committed at {caseActionStatus.timestamp} to Bank of Uganda gateway journal.
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <button
                          onClick={() => handleOperatorAction('rejected')}
                          className="py-2.5 bg-red-600 hover:bg-red-700 text-slate-100 font-bold font-mono rounded-xl text-[10px] uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 shadow-md shadow-red-950/10"
                        >
                          <ShieldX className="w-3.5 h-3.5" />
                          Freeze & Flag
                        </button>
                        <button
                          onClick={() => handleOperatorAction('routed')}
                          className="py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold font-mono rounded-xl text-[10px] uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 border border-slate-700/50"
                        >
                          <Sliders className="w-3.5 h-3.5" />
                          Escalate Node
                        </button>
                        <button
                          onClick={() => handleOperatorAction('approved')}
                          className="py-2.5 bg-emerald-600 hover:bg-emerald-700 text-slate-100 font-bold font-mono rounded-xl text-[10px] uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 shadow-md shadow-emerald-950/10"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Approve Flow
                        </button>
                      </div>
                    )}
                  </div>

                  {/* PROGRESSIVE DISCLOSURE: SEMANTIC MAPPING REGISTER */}
                  <div className="bg-slate-950/40 border border-slate-900 rounded-xl p-4 space-y-3">
                    <div className="flex items-center justify-between text-slate-400">
                      <span className="font-mono text-[9px] font-bold uppercase tracking-wider">Semantic Translation Registry</span>
                      <span className="text-[9px] bg-slate-900 px-2 py-0.5 rounded text-slate-500 font-mono">BOU Regulatory Guideline</span>
                    </div>
                    
                    <p className="text-[10px] text-slate-500 leading-normal">
                      Under the Bank of Uganda National Payments Act 2020, high-dimensional anomaly score structures must be translated to human auditors into clear behavioral definitions.
                    </p>

                    <div className="overflow-hidden border border-slate-900/80 rounded-lg text-[10px]">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-950 text-slate-500 font-mono">
                            <th className="p-2 font-semibold">Technical Output (AI Engine)</th>
                            <th className="p-2 font-semibold">Auditor Translation</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-900 text-slate-400 bg-slate-950/20">
                          <tr>
                            <td className="p-2 font-mono text-[9px] text-slate-500">High Reconstruction Loss (L &ge; &theta;)</td>
                            <td className="p-2">Atypical Transaction Pattern Detected</td>
                          </tr>
                          <tr>
                            <td className="p-2 font-mono text-[9px] text-slate-500">Isolation Path &lt; Threshold (s &ge; &theta;)</td>
                            <td className="p-2">High-Risk Velocity Alert</td>
                          </tr>
                          <tr>
                            <td className="p-2 font-mono text-[9px] text-slate-500">Shapley Values Dominance (SHAP)</td>
                            <td className="p-2 font-medium text-amber-500">Key Risk Indicators</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                </div>
              )}

              {/* TWO TIER IMPLEMENTATION: ANALYST MODE (Deep-Dive Mathematical Telemetry) */}
              {uiMode === 'analyst' && (
                <div className="space-y-5">
                  
                  {/* Warning regarding raw math disclosure */}
                  <div className="p-3 bg-amber-500/5 border border-amber-500/15 rounded-xl text-amber-400 flex items-start gap-2.5">
                    <Info className="w-4 h-4 shrink-0 mt-0.5" />
                    <p className="text-[10px] leading-relaxed">
                      <strong>Analyst Decoupled View:</strong> Revealing mathematical telemetry, isolation space scores, deep-learning reconstruction loss values, and direct feature SHAP vectors for detailed auditing.
                    </p>
                  </div>

                  {/* Live ML Calibration sliders */}
                  <div className="bg-slate-950 p-4 rounded-2xl border border-slate-900 space-y-4">
                    <div className="flex items-center gap-1.5 text-slate-400 font-mono text-[10px] font-bold uppercase tracking-wider">
                      <Sliders className="w-3.5 h-3.5 text-amber-500" />
                      <span>Decision Border Tuning</span>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="space-y-1.5">
                        <div className="flex justify-between font-mono text-[10px]">
                          <span className="text-slate-400">Isolation Forest (s-score):</span>
                          <span className="text-amber-400 font-bold">s &ge; {ifThreshold.toFixed(2)}</span>
                        </div>
                        <input
                          type="range"
                          min="0.4"
                          max="0.85"
                          step="0.05"
                          value={ifThreshold}
                          onChange={(e) => setIfThreshold(Number(e.target.value))}
                          className="w-full accent-amber-500 cursor-pointer h-1 bg-slate-900 rounded-lg appearance-none"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex justify-between font-mono text-[10px]">
                          <span className="text-slate-400">Autoencoder (MSE loss L-score):</span>
                          <span className="text-amber-400 font-bold">L &ge; {aeThreshold.toFixed(2)}</span>
                        </div>
                        <input
                          type="range"
                          min="1.0"
                          max="5.0"
                          step="0.25"
                          value={aeThreshold}
                          onChange={(e) => setAeThreshold(Number(e.target.value))}
                          className="w-full accent-amber-500 cursor-pointer h-1 bg-slate-900 rounded-lg appearance-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Multi-Gate raw stats */}
                  <div className="space-y-2">
                    <span className="text-slate-400 font-mono text-[10px] font-bold uppercase tracking-wider block">Raw Math Scoring Gateways</span>
                    
                    <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-mono">
                      {/* Gate 1 */}
                      <div className={`p-3 rounded-xl border flex flex-col justify-between h-20 ${
                        selectedTx.ruleVelocityAlert 
                          ? 'bg-red-500/10 border-red-500/20 text-red-400' 
                          : 'bg-emerald-500/5 border-emerald-500/15 text-emerald-400'
                      }`}>
                        <span className="text-[9px] text-slate-500 uppercase font-bold block">1. Velocity Rule</span>
                        <span className="font-bold text-xs mt-1.5">{selectedTx.ruleVelocityAlert ? 'FLAGGED (s=1)' : 'CLEARED (s=0)'}</span>
                      </div>

                      {/* Gate 2 */}
                      <div className={`p-3 rounded-xl border flex flex-col justify-between h-20 ${
                        selectedTx.isolationForestScore >= ifThreshold 
                          ? 'bg-red-500/10 border-red-500/20 text-red-400' 
                          : 'bg-emerald-500/5 border-emerald-500/15 text-emerald-400'
                      }`}>
                        <span className="text-[9px] text-slate-500 uppercase font-bold block">2. iForest Score</span>
                        <span className="text-[11px] font-bold mt-1.5">s = {selectedTx.isolationForestScore.toFixed(3)}</span>
                      </div>

                      {/* Gate 3 */}
                      <div className={`p-3 rounded-xl border flex flex-col justify-between h-20 ${
                        selectedTx.autoencoderLoss >= aeThreshold 
                          ? 'bg-red-500/10 border-red-500/20 text-red-400' 
                          : 'bg-emerald-500/5 border-emerald-500/15 text-emerald-400'
                      }`}>
                        <span className="text-[9px] text-slate-500 uppercase font-bold block">3. Autoencoder Loss</span>
                        <span className="text-[11px] font-bold mt-1.5">L = {selectedTx.autoencoderLoss.toFixed(3)}</span>
                      </div>
                    </div>
                  </div>

                  {/* SHAP Attribution Gauges */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 font-mono text-[10px] font-bold uppercase tracking-wider block font-mono">Shapley Weights Matrix [g_k]</span>
                      <span className="text-[9px] text-slate-500 font-mono">Additive Feature Attribution</span>
                    </div>

                    <div className="bg-slate-950 p-4 rounded-2xl border border-slate-900 space-y-3">
                      
                      {/* Amount */}
                      <div className="space-y-1">
                        <div className="flex justify-between font-mono text-[10px]">
                          <span className="text-slate-400">Amount Variance (x_amount)</span>
                          <span className="text-slate-200 font-semibold">{selectedTx.xaiShapValues.amount.toFixed(2)}</span>
                        </div>
                        <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${selectedTx.xaiShapValues.amount > 0.4 ? 'bg-red-500' : 'bg-amber-500/60'}`} 
                            style={{ width: `${selectedTx.xaiShapValues.amount * 100}%` }} 
                          />
                        </div>
                      </div>

                      {/* Velocity Tx Count */}
                      <div className="space-y-1">
                        <div className="flex justify-between font-mono text-[10px]">
                          <span className="text-slate-400">Velocity Count (x_vel_count)</span>
                          <span className="text-slate-200 font-semibold">{selectedTx.xaiShapValues.velocityTxCount.toFixed(2)}</span>
                        </div>
                        <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${selectedTx.xaiShapValues.velocityTxCount > 0.4 ? 'bg-red-500' : 'bg-amber-500/60'}`} 
                            style={{ width: `${selectedTx.xaiShapValues.velocityTxCount * 100}%` }} 
                          />
                        </div>
                      </div>

                      {/* Network Graph */}
                      <div className="space-y-1">
                        <div className="flex justify-between font-mono text-[10px]">
                          <span className="text-slate-400">Graph Convergence Hub (x_graph_hub)</span>
                          <span className="text-slate-200 font-semibold">{Math.max(selectedTx.xaiShapValues.fanIn, selectedTx.xaiShapValues.fanOut).toFixed(2)}</span>
                        </div>
                        <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${Math.max(selectedTx.xaiShapValues.fanIn, selectedTx.xaiShapValues.fanOut) > 0.4 ? 'bg-red-500' : 'bg-amber-500/60'}`} 
                            style={{ width: `${Math.max(selectedTx.xaiShapValues.fanIn, selectedTx.xaiShapValues.fanOut) * 100}%` }} 
                          />
                        </div>
                      </div>

                      {/* Initiation hour */}
                      <div className="space-y-1">
                        <div className="flex justify-between font-mono text-[10px]">
                          <span className="text-slate-400">Initiation Hour (x_temporal_shift)</span>
                          <span className="text-slate-200 font-semibold">{selectedTx.xaiShapValues.timeOfInitiation.toFixed(2)}</span>
                        </div>
                        <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${selectedTx.xaiShapValues.timeOfInitiation > 0.4 ? 'bg-red-500' : 'bg-amber-500/60'}`} 
                            style={{ width: `${selectedTx.xaiShapValues.timeOfInitiation * 100}%` }} 
                          />
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* Math Formula Panel (progressive disclosure block) */}
                  <div className="p-4 bg-slate-950/80 border border-slate-900 rounded-2xl font-mono text-[10px] space-y-1">
                    <span className="text-slate-500 text-[9px] font-bold block uppercase tracking-wider mb-1">Statistical Framework References</span>
                    <div>• Autoencoder: L(x, y) = || x - g(f(x)) ||^2</div>
                    <div>• Isolation Forest: s(x, n) = 2^( - E(h(x)) / c(n) )</div>
                    <div>• Local Outlier score bound: Chebyshev-Cheby: k &ge; 3.0</div>
                  </div>

                </div>
              )}

              {/* Decoupled Narrative Generator */}
              <div className="space-y-2 pt-2 border-t border-slate-900">
                <span className="text-slate-400 font-mono text-[10px] font-bold uppercase tracking-wider block">Decoupled Humanized Statement</span>
                <div className="p-3.5 bg-slate-950/80 rounded-xl border border-slate-900 flex items-start gap-2.5">
                  <FileText className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <p className="text-[11px] text-slate-300 leading-relaxed italic">
                    {isCurrentlyAnomalous ? (
                      <span>
                        ALERT STATEMENT: Suspicious transaction activity discovered from node {selectedTx.senderMsisdn}. 
                        Reason: {getSemanticRiskIndicators(selectedTx)[0].label} caused by {getSemanticRiskIndicators(selectedTx)[0].details}
                      </span>
                    ) : (
                      <span>Transaction is consistent with normal historical patterns. Recommended action: Settlement cleared.</span>
                    )}
                  </p>
                </div>
              </div>

            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-6 text-center text-slate-500">
              <ShieldAlert className="w-8 h-8 text-slate-700 mb-2" />
              <p className="text-xs">Select a transaction from the active core network stream to inspect.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
