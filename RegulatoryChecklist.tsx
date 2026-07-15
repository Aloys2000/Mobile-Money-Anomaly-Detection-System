import { useState } from 'react';
import { ShieldCheck, Landmark, CheckSquare, Square, RefreshCcw, AlertTriangle } from 'lucide-react';
import { RegulatoryRequirement } from '../types';

export default function RegulatoryChecklist() {
  const [requirements, setRequirements] = useState<RegulatoryRequirement[]>([
    {
      id: 'privacy_loc',
      section: 'Data Localization',
      title: 'Local Residency & Sovereignty (FIA & NPS Act, Section 56)',
      description: 'Customer transactional records and identity mappings must reside in cloud server instances geographically located inside Uganda, or under strict encrypted transit frameworks with local failovers.',
      bouRegulation: 'National Payment Systems Act, 2020 & Data Protection and Privacy Act, 2019',
      status: 'Pending'
    },
    {
      id: 'resilience_rto',
      section: 'System Resilience',
      title: 'Disaster Recovery (RTO < 2h, RPO < 30m)',
      description: 'System must maintain active-active regional replication (e.g., Multi-region Spanner/Bigtable) to guarantee continuous transactions processing during network breaks, meeting Bank of Uganda’s zero-downtime guidelines.',
      bouRegulation: 'BOU National Payment Systems Regulations, 2021 (Regulation 18)',
      status: 'Pending'
    },
    {
      id: 'aml_cft',
      section: 'AML / CFT Controls',
      title: 'Automated Sanction List Check (FIA Integration)',
      description: 'All nodes must cross-reference sender and recipient details against the Ugandan Financial Intelligence Authority (FIA) sanction list prior to Layer 2 machine learning evaluations.',
      bouRegulation: 'Anti-Money Laundering Regulations, 2015',
      status: 'Pending'
    },
    {
      id: 'audit_override',
      section: 'Audit Trail',
      title: 'Cryptographic Override Log Auditability',
      description: 'Every manual investigation override or false positive resolution must be logged using signed, immutable write-once logs stored for a minimum of 10 years for Bank of Uganda inspections.',
      bouRegulation: 'National Payment Systems Act, 2020 (Section 45)',
      status: 'Pending'
    },
    {
      id: 'limits_gate',
      section: 'Limits Enforcement',
      title: 'Layer 1 BOU Wallet Velocity Caps',
      description: 'Hard-coded transactional ceilings (e.g., UGX 20,000,000 daily limit for standard mobile money tiers) must be executed in low-latency in-memory databases (Redis) before executing ML inference.',
      bouRegulation: 'BOU circulars on Mobile Money Transaction Limits',
      status: 'Pending'
    },
    {
      id: 'xai_right',
      section: 'Customer Rights',
      title: 'Right to Explanation on Automated Decisions',
      description: 'If a transaction is blocked or suspended automatically by models, the customer has a right to know the high-level criteria of the block (implemented via SHAP translation).',
      bouRegulation: 'Data Protection and Privacy Regulations, 2021 (Section 34)',
      status: 'Pending'
    }
  ]);

  const toggleRequirement = (id: string) => {
    setRequirements(prev =>
      prev.map(req => {
        if (req.id === id) {
          const nextStatus = req.status === 'Compliant' ? 'Pending' : 'Compliant';
          return { ...req, status: nextStatus };
        }
        return req;
      })
    );
  };

  const markAllCompliant = () => {
    setRequirements(prev => prev.map(req => ({ ...req, status: 'Compliant' })));
  };

  const resetAll = () => {
    setRequirements(prev => prev.map(req => ({ ...req, status: 'Pending' })));
  };

  const compliantCount = requirements.filter(r => r.status === 'Compliant').length;
  const complianceScore = Math.round((compliantCount / requirements.length) * 100);

  // Derive regulatory feedback
  const getRegulatoryFeedback = () => {
    if (complianceScore === 100) {
      return {
        level: 'READY',
        color: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5',
        title: 'BOU Regulatory Readiness Approved',
        text: 'Prototype meets all audited requirements of the Bank of Uganda National Payment Systems (NPS) Act 2020. This structure is ready for the BOU Regulatory Sandbox entry.'
      };
    } else if (complianceScore >= 50) {
      return {
        level: 'PARTIAL',
        color: 'text-amber-400 border-amber-500/20 bg-amber-500/5',
        title: 'Conditional Sandbox Compliance',
        text: 'A minimum set of checks has been established. To achieve full compliance, configure local data hosting (Residency) and integrate cryptographic audit overrides.'
      };
    } else {
      return {
        level: 'CRITICAL_RISK',
        color: 'text-red-400 border-red-500/20 bg-red-500/5',
        title: 'Regulatory Rejection Warning',
        text: 'The architecture currently breaches critical Bank of Uganda National Payment System limits or localization policies. Deploying this stream live is highly subject to instant compliance audits.'
      };
    }
  };

  const feedback = getRegulatoryFeedback();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-100 font-display">4. Bank of Uganda (BOU) Regulatory Alignment</h2>
          <p className="text-sm text-slate-400 mt-1">
            Validating system readiness against the National Payment Systems (NPS) Act, 2020.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={markAllCompliant}
            className="px-2.5 py-1.5 border border-slate-800 bg-slate-900 hover:bg-slate-800 rounded text-xs text-slate-300 font-medium transition-all"
          >
            Mark All Compliant
          </button>
          <button
            onClick={resetAll}
            className="p-1.5 border border-slate-800 bg-slate-900 hover:bg-slate-800 rounded text-xs text-slate-400 hover:text-slate-200 transition-all"
            title="Reset Checklist"
          >
            <RefreshCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Compliance Score Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Score Card */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-900 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500">Regulatory Audit Index</span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-bold font-mono text-amber-400">{complianceScore}%</span>
              <span className="text-[10px] text-slate-500">Compliance</span>
            </div>
          </div>
          <div className="w-14 h-14 relative flex items-center justify-center">
            {/* Simple Radial Border SVG */}
            <svg className="absolute w-full h-full transform -rotate-90">
              <circle cx="28" cy="28" r="22" stroke="#1e293b" strokeWidth="4" fill="transparent" />
              <circle
                cx="28"
                cy="28"
                r="22"
                stroke="#f59e0b"
                strokeWidth="4"
                fill="transparent"
                strokeDasharray={138}
                strokeDashoffset={138 - (138 * complianceScore) / 100}
                className="transition-all duration-500"
              />
            </svg>
            <ShieldCheck className="w-6 h-6 text-amber-400" />
          </div>
        </div>

        {/* Dynamic Regulatory Feedback */}
        <div className={`md:col-span-2 p-4 rounded-xl border ${feedback.color} flex items-start gap-3`}>
          {feedback.level === 'CRITICAL_RISK' ? (
            <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
          ) : (
            <Landmark className="w-5 h-5 shrink-0 mt-0.5" />
          )}
          <div className="space-y-1 text-xs">
            <h4 className="font-bold uppercase tracking-wider">{feedback.title}</h4>
            <p className="opacity-80 leading-relaxed">{feedback.text}</p>
          </div>
        </div>
      </div>

      {/* Interactive Regulatory Table */}
      <div className="space-y-3">
        {requirements.map((req) => (
          <div
            key={req.id}
            onClick={() => toggleRequirement(req.id)}
            className={`p-4 rounded-xl border transition-all cursor-pointer ${
              req.status === 'Compliant'
                ? 'bg-slate-900/40 border-slate-800 hover:bg-slate-900/60'
                : 'bg-slate-950/20 border-slate-900 hover:bg-slate-950/40 opacity-70'
            }`}
          >
            <div className="flex items-start gap-3">
              <button className="shrink-0 mt-1 focus:outline-none">
                {req.status === 'Compliant' ? (
                  <CheckSquare className="w-4 h-4 text-amber-500" />
                ) : (
                  <Square className="w-4 h-4 text-slate-600" />
                )}
              </button>

              <div className="space-y-1.5 flex-1 text-xs">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                    req.status === 'Compliant' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                  }`}>
                    {req.section}
                  </span>
                  <span className="text-[10px] font-mono text-slate-500 font-semibold">{req.bouRegulation}</span>
                </div>

                <h3 className="font-semibold text-slate-200 text-sm leading-tight">{req.title}</h3>
                <p className="text-slate-400 leading-relaxed text-[11px]">{req.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
