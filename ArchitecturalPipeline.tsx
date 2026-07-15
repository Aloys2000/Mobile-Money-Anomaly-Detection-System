import { useState } from 'react';
import { Database, GitFork, AlertOctagon, HelpCircle, ArrowRight } from 'lucide-react';

export default function ArchitecturalPipeline() {
  const [activeTab, setActiveTab] = useState<'pipeline' | 'xai'>('pipeline');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-100 font-display">3. Production Architecture & Explainable AI (XAI)</h2>
          <p className="text-sm text-slate-400 mt-1">
            End-to-end Google Cloud infrastructure pipeline and model interpretability logic.
          </p>
        </div>
        <div className="flex gap-2 bg-slate-900 border border-slate-800 p-1 rounded-lg">
          <button
            onClick={() => setActiveTab('pipeline')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
              activeTab === 'pipeline'
                ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Database className="w-3.5 h-3.5" />
            GCP Pipeline Design
          </button>
          <button
            onClick={() => setActiveTab('xai')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
              activeTab === 'xai'
                ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <GitFork className="w-3.5 h-3.5" />
            Explainable AI (XAI)
          </button>
        </div>
      </div>

      {activeTab === 'pipeline' ? (
        <div className="space-y-6 text-slate-300">
          {/* Interactive SVG Flowchart of the Data Pipeline */}
          <section className="bg-slate-900/40 border border-slate-800/80 rounded-xl p-5 space-y-4">
            <h3 className="text-base font-semibold text-slate-200 font-display">Google Cloud real-time data flow</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              To support sub-second alerts for fraud ring detection, the system operates on a serverless, streaming event-driven backbone. 
              The layout below outlines how events ingestion, transformation, inference, and persistence are layered:
            </p>

            {/* Custom Responsive SVG Pipeline Diagram */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-950 overflow-x-auto">
              <div className="min-w-[700px] py-4">
                <svg viewBox="0 0 800 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
                  {/* Definition of gradients */}
                  <defs>
                    <linearGradient id="yellowGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#d97706" stopOpacity="0.8" />
                    </linearGradient>
                    <linearGradient id="grayGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#1e293b" />
                      <stop offset="100%" stopColor="#0f172a" />
                    </linearGradient>
                  </defs>

                  {/* Flow Lines */}
                  <path d="M100 80 H140" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 4" />
                  <path d="M240 80 H280" stroke="#f59e0b" strokeWidth="2" />
                  <path d="M380 80 H420" stroke="#f59e0b" strokeWidth="2" />
                  <path d="M520 80 H560" stroke="#f59e0b" strokeWidth="2" />
                  
                  {/* Splitting streams at database level */}
                  <path d="M660 80 C 690 80, 690 40, 710 40" stroke="#f59e0b" strokeWidth="2" />
                  <path d="M660 80 C 690 80, 690 120, 710 120" stroke="#f59e0b" strokeWidth="2" />

                  {/* Node 1: Ingestion API */}
                  <rect x="10" y="45" width="90" height="70" rx="6" fill="#1e293b" stroke="#334155" />
                  <text x="55" y="75" fill="#f1f5f9" fontSize="10" fontWeight="bold" textAnchor="middle">Telco Webhooks</text>
                  <text x="55" y="90" fill="#94a3b8" fontSize="8" textAnchor="middle">MTN & Airtel</text>
                  <text x="55" y="102" fill="#e2e8f0" fontSize="7" fontStyle="italic" textAnchor="middle">HTTPS / TLS 1.3</text>

                  {/* Node 2: PubSub */}
                  <rect x="140" y="45" width="100" height="70" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
                  <text x="190" y="75" fill="#f1f5f9" fontSize="10" fontWeight="bold" textAnchor="middle">Cloud Pub/Sub</text>
                  <text x="190" y="90" fill="#94a3b8" fontSize="8" textAnchor="middle">Ingestion Buffer</text>
                  <text x="190" y="102" fill="#fbbf24" fontSize="7" fontStyle="italic" textAnchor="middle">&lt; 5ms Latency</text>

                  {/* Node 3: Dataflow */}
                  <rect x="280" y="45" width="100" height="70" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
                  <text x="330" y="75" fill="#f1f5f9" fontSize="10" fontWeight="bold" textAnchor="middle">Cloud Dataflow</text>
                  <text x="330" y="90" fill="#94a3b8" fontSize="8" textAnchor="middle">Sliding Window State</text>
                  <text x="330" y="102" fill="#fbbf24" fontSize="7" fontStyle="italic" textAnchor="middle">Apache Beam Stream</text>

                  {/* Node 4: Vertex AI */}
                  <rect x="420" y="45" width="100" height="70" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
                  <text x="470" y="75" fill="#f1f5f9" fontSize="10" fontWeight="bold" textAnchor="middle">Vertex AI</text>
                  <text x="470" y="90" fill="#94a3b8" fontSize="8" textAnchor="middle">ML Inference Core</text>
                  <text x="470" y="102" fill="#fbbf24" fontSize="7" fontStyle="italic" textAnchor="middle">iForest + Autoencoder</text>

                  {/* Node 5: Decision Gateway */}
                  <rect x="560" y="45" width="100" height="70" rx="6" fill="#78350f" stroke="#fbbf24" />
                  <text x="610" y="75" fill="#fef3c7" fontSize="10" fontWeight="bold" textAnchor="middle">Decision Engine</text>
                  <text x="610" y="90" fill="#fde68a" fontSize="8" textAnchor="middle">Rules + XAI SHAP</text>
                  <text x="610" y="102" fill="#fde68a" fontSize="7" fontStyle="italic" textAnchor="middle">&lt; 10ms Process</text>

                  {/* Node 6a: Firestore */}
                  <rect x="710" y="15" width="80" height="45" rx="4" fill="#1e293b" stroke="#475569" />
                  <text x="750" y="38" fill="#f1f5f9" fontSize="9" fontWeight="bold" textAnchor="middle">Firestore</text>
                  <text x="750" y="50" fill="#94a3b8" fontSize="7" textAnchor="middle">Real-time alerts hot DB</text>

                  {/* Node 6b: BigQuery */}
                  <rect x="710" y="100" width="80" height="45" rx="4" fill="#1e293b" stroke="#475569" />
                  <text x="750" y="123" fill="#f1f5f9" fontSize="9" fontWeight="bold" textAnchor="middle">BigQuery</text>
                  <text x="750" y="135" fill="#94a3b8" fontSize="7" textAnchor="middle">Analytical Lakehouse</text>

                  {/* Legend */}
                  <rect x="10" y="180" width="780" height="50" rx="6" fill="#0b0f19" stroke="#1e293b" />
                  <text x="25" y="210" fill="#94a3b8" fontSize="8" fontWeight="bold">PROCESS CHAIN:</text>
                  <text x="120" y="210" fill="#cbd5e1" fontSize="8">1. Telco HTTPS Webhooks push to</text>
                  <text x="270" y="210" fill="#cbd5e1" fontSize="8">2. Pub/Sub queue. Dataflow extracts features,</text>
                  <text x="490" y="210" fill="#cbd5e1" fontSize="8">3. Vertex AI predicts score. Decision Engine runs XAI,</text>
                  <text x="735" y="210" fill="#cbd5e1" fontSize="8">4. Alerts route to Firestore.</text>
                </svg>
              </div>
            </div>

            {/* Structured Pipeline Explanations */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed text-slate-400">
              <div className="space-y-2">
                <span className="font-bold text-slate-200 block">1. Ingestion & Streaming Aggregation</span>
                <p>
                  <strong>Pub/Sub Ingestion Buffer</strong> handles extreme throughput variance, e.g., during major sports matches or holidays in Uganda. 
                  It isolates raw telco transactional databases from analytic computation spikes.
                </p>
                <p>
                  <strong>Apache Beam on Dataflow</strong> manages streaming state. Since mobile money networks are stateful (tracking 
                  <em>how many unique accounts</em> have sent money to target $r$ in the past 24 hours), Dataflow keeps short-term windows 
                  in solid-state key-value backends inside worker memory, updating aggregate vectors on the fly without database roundtrips.
                </p>
              </div>

              <div className="space-y-2">
                <span className="font-bold text-slate-200 block">2. Model Inference & Storage Separation</span>
                <p>
                  <strong>Vertex AI Online Prediction endpoints</strong> serve Triton inference containers running the PyTorch Autoencoder 
                  and scikit-learn Isolation Forest. Sub-50ms latency ensures we can score transactions inline before approving bank settlement, if required.
                </p>
                <p>
                  <strong>Storage Bifurcation</strong> is used to maximize cost efficiency and compliance. Standard, non-anomalous streams 
                  bypass Firestore completely and write directly to <em>BigQuery</em> via streaming insertions for long-term audit logs and 
                  scheduled retraining. Only suspicious anomalies are routed to <em>Firestore</em> to trigger instant websockets alerts for security dispatch.
                </p>
              </div>
            </div>
          </section>
        </div>
      ) : (
        <div className="space-y-6 text-slate-300">
          {/* Explainable AI SHAP Framework */}
          <section className="bg-slate-900/40 border border-slate-800/80 rounded-xl p-5 space-y-4">
            <h3 className="text-base font-semibold text-slate-200 font-display">Explainable AI (XAI) Engine</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Black-box ML models (like deep autoencoders) are useless to financial compliance officers without context. 
              Under Bank of Uganda guidelines, automated decisions must be explainable. We implement local 
              <strong>Shapley Additive exPlanations (SHAP)</strong> values to calculate feature attributions:
            </p>

            <div className="bg-slate-950 p-4 rounded-lg border border-slate-900 text-xs text-slate-400 space-y-2">
              <span className="font-mono text-amber-400 block font-semibold">Mathematical Attribution Definition:</span>
              <p>
                For a transaction prediction function <span className="font-mono text-slate-200">f(x)</span>, 
                the Shapley value <span className="font-mono text-slate-200">\phi_i</span> of feature <span className="font-mono text-slate-200">i</span> represents 
                the average marginal contribution of feature <span className="font-mono text-slate-200">i</span> across all possible subsets of features <span className="font-mono text-slate-200">{"S \\subseteq F \\setminus \\{i\\}"}</span>:
              </p>
              <div className="bg-slate-900/60 p-3 rounded font-mono text-center text-amber-300 my-2 text-sm overflow-x-auto">
                {"\\phi_i(x) = \\sum_{S \\subseteq F \\setminus \\{i\\}} \\frac{|S|! (|F| - |S| - 1)!}{|F|!} [f_x(S \\cup \\{i\\}) - f_x(S)]"}
              </div>
              <p>
                This ensures the sum of attributions is equal to the difference between the model output and base expected value: 
                <span className="font-mono text-slate-200">\sum \phi_i(x) = f(x) - E[f(X)]</span>.
              </p>
            </div>

            {/* Human Readable Alerts Translation Logic */}
            <div className="space-y-3">
              <span className="text-xs font-semibold text-slate-400 font-mono uppercase tracking-wider block">Translation Engine Logic (Alerts Synthesis)</span>
              <div className="bg-slate-950/40 p-4 border border-slate-800 rounded-lg space-y-3 text-xs leading-relaxed">
                <p>
                  To convert mathematical Shapley vectors <span className="font-mono">\phi</span> into actionable human-readable 
                  statements for regional investigators, we map high attribution values to localized warning templates:
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-slate-900/50 p-3 rounded border border-slate-800 space-y-1.5">
                    <span className="font-bold text-red-400 font-mono block">{"If \\phi[velocity_count] > \\text{Threshold}"}</span>
                    <p className="text-slate-400 text-[11px]">
                      <em>Investigator Alert:</em> "High-frequency activity identified. Sender initiated {`{velocity_tx_count}`} transactions" 
                      within 1 hour, breaching normal regional thresholds."
                    </p>
                  </div>

                  <div className="bg-slate-900/50 p-3 rounded border border-slate-800 space-y-1.5">
                    <span className="font-bold text-red-400 font-mono block">{"If \\phi[fan_out] > \\text{Threshold}"}</span>
                    <p className="text-slate-400 text-[11px]">
                      <em>Investigator Alert:</em> "Distributive branching structure. Cash is dispersing from a single hub to {`{fan_out}`}" 
                      distinct mobile numbers, highly indicating a money mule ring payout."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Python Pseudocode for Translation */}
          <section className="bg-slate-950 rounded-xl border border-slate-800 overflow-hidden">
            <div className="bg-slate-900/60 px-4 py-3 flex items-center justify-between border-b border-slate-800">
              <span className="font-mono text-xs text-slate-400">explainability_translation.py</span>
              <span className="text-xs text-slate-500 font-mono">Python 3.10+</span>
            </div>
            <pre className="p-4 overflow-x-auto font-mono text-xs text-amber-200/90 leading-relaxed select-all">
{`def translate_shapley_to_alert(shap_values: dict, features: dict) -> List[str]:
    """
    Translates mathematical SHAP values into localized, human-readable compliance alerts.
    """
    alerts = []
    
    # Check amount attribution
    if shap_values.get('amount_ugx', 0) > 0.35:
        alerts.append(
            f"Financial limit warning: Transaction amount of UGX {features['amount_ugx']:,} "
            f"is highly outlier-ish, contributing {shap_values['amount_ugx']:.1%} to anomaly score."
        )
        
    # Check velocity count attribution
    if shap_values.get('velocity_tx_count', 0) > 0.30:
        alerts.append(
            f"Velocity warning: High transaction frequency. User triggered {features['velocity_tx_count_1h']} "
            f"transactions in a 1-hour window. Sourced from single device ID {features['device_fingerprint']}."
        )
        
    # Check network fan-out (money-laundering cascades)
    if shap_values.get('fan_out', 0) > 0.25:
        alerts.append(
            f"Network structure warning: High Fan-Out distribution. Central source account sending to "
            f"{features['network_fan_out']} unique recipient wallets in past 24 hours, fitting mule ring cash-out structures."
        )
        
    # Default fallback if anomalies are triggered by a combination of minor triggers
    if not alerts:
        alerts.append(
            "Multi-factor structural deviation: High aggregate score driven by combination of "
            "unusual midnight timing, unverified device, and local currency transaction size."
        )
        
    return alerts
`}
            </pre>
          </section>
        </div>
      )}
    </div>
  );
}
