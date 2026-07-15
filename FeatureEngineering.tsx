import { useState } from 'react';
import { Network, TrendingUp, ShieldAlert, Code2, Calculator, BarChart3 } from 'lucide-react';

export default function FeatureEngineering() {
  const [activeTab, setActiveTab] = useState<'formulas' | 'imbalance'>('formulas');
  
  // Imbalance parameters for simulation
  const [normalCount, setNormalCount] = useState<number>(1000000);
  const [fraudCount, setFraudCount] = useState<number>(100);
  const [imbalanceMitigation, setImbalanceMitigation] = useState<'none' | 'smote' | 'weighted'>('weighted');

  // Math helper
  const fraudRatioPercent = (fraudCount / (normalCount + fraudCount)) * 100;
  
  // Calculate simulated metrics
  const getSimulatedPerformance = () => {
    if (imbalanceMitigation === 'none') {
      return { recall: '8.0%', precision: '85.0%', f1: '0.14', description: 'Model suffers from extreme majority-class bias. It predicts almost all transactions as "Normal" because it minimizes global loss by ignoring fraud.' };
    } else if (imbalanceMitigation === 'smote') {
      return { recall: '91.5%', precision: '62.0%', f1: '0.74', description: 'SMOTE generates synthetic fraudulent profiles. Excellent coverage (Recall), but slightly higher false positive rate (Precision) due to synthesis over boundary regions.' };
    } else {
      return { recall: '88.0%', precision: '79.5%', f1: '0.83', description: 'Class-Weighted Focal Loss applies a high penalty multiplier to fraud errors during optimization, finding a clean trade-off between false alarms and detection.' };
    }
  };

  const performance = getSimulatedPerformance();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-100 font-display">2. Feature Engineering & Dataset Imbalance</h2>
          <p className="text-sm text-slate-400 mt-1">
            Constructing real-time streaming signals and mathematically adjusting for sparse fraud signals.
          </p>
        </div>
        <div className="flex gap-2 bg-slate-900 border border-slate-800 p-1 rounded-lg">
          <button
            onClick={() => setActiveTab('formulas')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
              activeTab === 'formulas'
                ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            Velocity & Network Formulas
          </button>
          <button
            onClick={() => setActiveTab('imbalance')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
              activeTab === 'imbalance'
                ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            Class Imbalance Simulation
          </button>
        </div>
      </div>

      {activeTab === 'formulas' ? (
        <div className="space-y-6 text-slate-300">
          {/* Velocity Metrics */}
          <section className="bg-slate-900/40 border border-slate-800/80 rounded-xl p-5 space-y-4">
            <div className="flex items-center gap-2 text-amber-400 font-medium font-display">
              <TrendingUp className="w-4 h-4" />
              <h3>A. Real-Time Velocity Metrics</h3>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Velocity features capture structural, rapid-fire transactions representing cashouts or smurfing. 
              We calculate aggregate frequencies and total volume in a sliding temporal window <span className="font-mono">T</span>.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-950 p-4 border border-slate-900 rounded-lg space-y-2">
                <span className="text-xs font-semibold text-slate-400 font-mono">1. Transaction Frequency Count</span>
                <p className="text-xs text-slate-400 mt-1">
                  Total transactions initiated by user <span className="font-mono">u</span> over sliding temporal window <span className="font-mono">T</span>:
                </p>
                <div className="bg-slate-900/50 p-3 rounded font-mono text-center text-amber-300 text-sm border border-slate-800/50">
                  {"V_{count}(u, T) = \\sum_{t_i \\in [t - T, t]} 1_{ (sender = u) }"}
                </div>
              </div>

              <div className="bg-slate-950 p-4 border border-slate-900 rounded-lg space-y-2">
                <span className="text-xs font-semibold text-slate-400 font-mono">2. Cumulative Transaction Volume</span>
                <p className="text-xs text-slate-400 mt-1">
                  Total cash volume (UGX) moved by user <span className="font-mono">u</span> over sliding window <span className="font-mono">T</span>:
                </p>
                <div className="bg-slate-900/50 p-3 rounded font-mono text-center text-amber-300 text-sm border border-slate-800/50">
                  {"V_{vol}(u, T) = \\sum_{t_i \\in [t - T, t]} Amount(t_i) \\cdot 1_{ (sender = u) }"}
                </div>
              </div>
            </div>

            <div className="bg-slate-950 p-4 border border-slate-900 rounded-lg space-y-2">
              <span className="text-xs font-semibold text-slate-400 font-mono">3. Relative Velocity Ratio (Volatility Metric)</span>
              <p className="text-xs text-slate-400 mt-1">
                Compares short-term velocity (<span className="font-mono">{"T_1 = 5\\text{ mins}"}</span>) to long-term velocity 
                (<span className="font-mono">{"T_2 = 24\\text{ hours}"}</span>). A sudden spike relative to historical trends:
              </p>
              <div className="bg-slate-900/50 p-3 rounded font-mono text-center text-amber-300 text-sm border border-slate-800/50">
                {"R_{vel}(u, T_1, T_2) = \\frac{V_{vol}(u, T_1) / T_1}{V_{vol}(u, T_2) / T_2 + \\epsilon}"}
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Where <span className="font-mono">\epsilon &gt; 0</span> is a small regularization constant to prevent division-by-zero 
                in dormant accounts initiating fresh transactions.
              </p>
            </div>
          </section>

          {/* Network Graph Features */}
          <section className="bg-slate-900/40 border border-slate-800/80 rounded-xl p-5 space-y-4">
            <div className="flex items-center gap-2 text-amber-400 font-medium font-display">
              <Network className="w-4 h-4" />
              <h3>B. Real-Time Network Analysis Metrics</h3>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Mobile money fraud in East Africa often utilizes <strong>money mule rings</strong> (where a central account distributes cash 
              to multiple accounts, or multiple "smurfs" accumulate cash into a central consolidation account). 
              We extract local structural network graph metrics on a streaming basis:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-950 p-4 border border-slate-900 rounded-lg space-y-2">
                <span className="text-xs font-semibold text-slate-400 font-mono">1. Network Fan-In (In-Degree)</span>
                <p className="text-xs text-slate-400">
                  Count of unique sending nodes targeting recipient account <span className="font-mono">r</span> within temporal window <span className="font-mono">T</span>:
                </p>
                <div className="bg-slate-900/50 p-3 rounded font-mono text-center text-amber-300 text-sm border border-slate-800/50">
                  {"d_{in}(r, T) = |\\{ s \\in U \\mid \\exists \\text{Tx}(s, r, t_i) \\text{ where } t_i \\in [t-T, t] \\}|"}
                </div>
              </div>

              <div className="bg-slate-950 p-4 border border-slate-900 rounded-lg space-y-2">
                <span className="text-xs font-semibold text-slate-400 font-mono">2. Network Fan-Out (Out-Degree)</span>
                <p className="text-xs text-slate-400">
                  Count of unique recipient nodes targeted by sender account <span className="font-mono">s</span> within temporal window <span className="font-mono">T</span>:
                </p>
                <div className="bg-slate-900/50 p-3 rounded font-mono text-center text-amber-300 text-sm border border-slate-800/50">
                  {"d_{out}(s, T) = |\\{ r \\in U \\mid \\exists \\text{Tx}(s, r, t_i) \\text{ where } t_i \\in [t-T, t] \\}|"}
                </div>
              </div>
            </div>

            <div className="bg-slate-950 p-4 border border-slate-900 rounded-lg space-y-2">
              <span className="text-xs font-semibold text-slate-400 font-mono">3. Hub-and-Spoke Fan Ratio</span>
              <p className="text-xs text-slate-400">
                Measures whether an account acts primarily as a distributor or aggregator. 
                Extreme ratios are a primary feature for automated money-laundering cascades:
              </p>
              <div className="bg-slate-900/50 p-3 rounded font-mono text-center text-amber-300 text-sm border border-slate-800/50">
                {"R_{hub}(u, T) = \\frac{d_{out}(u, T)}{d_{in}(u, T) + 1}"}
              </div>
            </div>
          </section>

          {/* Python Feature Calculation Code */}
          <section className="bg-slate-950 rounded-xl border border-slate-800 overflow-hidden">
            <div className="bg-slate-900/60 px-4 py-3 flex items-center justify-between border-b border-slate-800">
              <span className="font-mono text-xs text-slate-400">feature_engineering.py</span>
              <span className="text-xs text-slate-500 font-mono">Python 3.10+ (Apache Beam)</span>
            </div>
            <pre className="p-4 overflow-x-auto font-mono text-xs text-amber-200/90 leading-relaxed select-all">
{`import apache_beam as beam
from datetime import datetime, timedelta

class CalculateVelocityMetrics(beam.DoFn):
    """
    Stateful Apache Beam transformation computing sliding velocity.
    Processes stream on an event-time basis using Beam bag state.
    """
    def process(self, element, 
                window=beam.DoFn.WindowParam,
                timestamp=beam.DoFn.TimestampParam):
        sender, tx_data = element
        amount = tx_data['amount_ugx']
        time_event = timestamp.to_utc_datetime()
        
        # In practice, we query low-latency aggregate caches in Dataflow State APIs:
        # 1. Increment rolling transaction count in sliding 1-hour window
        # 2. Accumulate aggregate cash flow (UGX)
        # 3. Output standard Feature Vector for inference:
        feature_vector = {
            'sender_msisdn': sender,
            'amount_ugx': amount,
            'velocity_count_1h': tx_data.get('count_1h', 1),
            'velocity_volume_1h': tx_data.get('vol_1h', amount),
            'fan_in_24h': tx_data.get('fan_in_24h', 1),
            'fan_out_24h': tx_data.get('fan_out_24h', 1),
            'relative_volatility': tx_data.get('vel_ratio_5m_24h', 1.0)
        }
        yield feature_vector
`}
            </pre>
          </section>
        </div>
      ) : (
        <div className="space-y-6 text-slate-300">
          {/* Class Imbalance Mathematical Section */}
          <section className="bg-slate-900/40 border border-slate-800/80 rounded-xl p-5 space-y-4">
            <h3 className="text-base font-semibold text-slate-200 font-display">Imbalance Mitigation Mathematics</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              In real-world mobile networks like MTN Uganda, fraud accounts for <span className="font-mono">&lt; 0.01%</span> of transactions. 
              Standard machine learning classifiers exhibit <strong>majority-class bias</strong>, minimizing global classification error by predicting 
              <em>all</em> transactions as benign.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="bg-slate-950 border border-slate-900 p-4 rounded-lg space-y-2">
                <h4 className="font-bold text-amber-400">1. SMOTE Vector Synthesis</h4>
                <p className="text-slate-400 leading-relaxed">
                  Synthesizes minority vector points along line segments joining k-nearest minority neighbors:
                </p>
                <div className="bg-slate-900/50 p-3 rounded font-mono text-center text-amber-300 my-2">
                  {"x_{new} = x_i + \\lambda \\cdot (x_{zi} - x_i)"}
                </div>
                <p className="text-slate-500 leading-relaxed">
                  Where <span className="font-mono text-slate-300">{"x_i"}</span> is a fraud instance vector, 
                  <span className="font-mono text-slate-300">{"x_{zi}"}</span> is its chosen k-NN neighbor, 
                  and <span className="font-mono text-slate-300">{"\\lambda \\sim \\text{Uniform}(0, 1)"}</span>.
                </p>
              </div>

              <div className="bg-slate-950 border border-slate-900 p-4 rounded-lg space-y-2">
                <h4 className="font-bold text-amber-400">2. Class-Weighted Loss Function</h4>
                <p className="text-slate-400 leading-relaxed">
                  Penalizes classification errors on rare fraud instances significantly harder during training:
                </p>
                <div className="bg-slate-900/50 p-3 rounded font-mono text-center text-amber-300 my-2">
                  {"L_{wBCE} = - \\sum_{i} [w \\cdot y_i \\log(p_i) + (1 - y_i) \\log(1 - p_i)]"}
                </div>
                <p className="text-slate-500 leading-relaxed">
                  Where class weight <span className="font-mono text-slate-300">{"w = N_{normal} / N_{fraud}"}</span> handles massive skew. 
                  Focal Loss scales this further to focus on "hard" boundary examples.
                </p>
              </div>
            </div>
          </section>

          {/* Interactive Classifier Optimizer Dashboard */}
          <section className="bg-slate-900/40 border border-slate-800/80 rounded-xl p-5 space-y-6">
            <div>
              <h4 className="text-sm font-semibold text-slate-100 font-display">Interactive Synthetic Calibration Simulator</h4>
              <p className="text-xs text-slate-400 mt-1">
                Configure your mobile money transaction dataset sizing and select mitigation strategies to preview the simulated detection rate.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Sliders */}
              <div className="space-y-4 bg-slate-950 p-4 rounded-lg border border-slate-900 text-xs">
                <h5 className="font-bold text-slate-400 uppercase tracking-wider mb-2">Dataset Parameters</h5>
                
                <div className="space-y-1">
                  <div className="flex justify-between font-mono">
                    <span>Normal Transactions:</span>
                    <span className="text-slate-200">{normalCount.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min="100000"
                    max="5000000"
                    step="100000"
                    value={normalCount}
                    onChange={(e) => setNormalCount(Number(e.target.value))}
                    className="w-full accent-amber-500"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between font-mono">
                    <span>Fraud Transactions:</span>
                    <span className="text-red-400">{fraudCount.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="1000"
                    step="10"
                    value={fraudCount}
                    onChange={(e) => setFraudCount(Number(e.target.value))}
                    className="w-full accent-amber-500"
                  />
                </div>

                <div className="pt-2 border-t border-slate-900">
                  <span className="text-slate-400 block mb-1">Base Imbalance Ratio:</span>
                  <span className="font-mono text-amber-400 font-semibold">{fraudRatioPercent.toFixed(4)}% Fraudulent</span>
                </div>
              </div>

              {/* Selector */}
              <div className="space-y-3 bg-slate-950 p-4 rounded-lg border border-slate-900 text-xs">
                <h5 className="font-bold text-slate-400 uppercase tracking-wider mb-2">Mitigation Strategy</h5>
                
                <label className="flex items-start gap-2.5 p-2 rounded-md hover:bg-slate-900 cursor-pointer">
                  <input
                    type="radio"
                    name="mitigation"
                    checked={imbalanceMitigation === 'none'}
                    onChange={() => setImbalanceMitigation('none')}
                    className="mt-0.5 accent-amber-500"
                  />
                  <div>
                    <span className="font-bold block text-slate-300">No Mitigation</span>
                    <span className="text-slate-500 text-[10px]">Train standard XGBoost/AE on raw imbalanced frames.</span>
                  </div>
                </label>

                <label className="flex items-start gap-2.5 p-2 rounded-md hover:bg-slate-900 cursor-pointer">
                  <input
                    type="radio"
                    name="mitigation"
                    checked={imbalanceMitigation === 'smote'}
                    onChange={() => setImbalanceMitigation('smote')}
                    className="mt-0.5 accent-amber-500"
                  />
                  <div>
                    <span className="font-bold block text-slate-300">SMOTE Synthesis</span>
                    <span className="text-slate-500 text-[10px]">Upsample fraud vector space prior to model training.</span>
                  </div>
                </label>

                <label className="flex items-start gap-2.5 p-2 rounded-md hover:bg-slate-900 cursor-pointer">
                  <input
                    type="radio"
                    name="mitigation"
                    checked={imbalanceMitigation === 'weighted'}
                    onChange={() => setImbalanceMitigation('weighted')}
                    className="mt-0.5 accent-amber-500"
                  />
                  <div>
                    <span className="font-bold block text-slate-300">Weighted Focal Loss</span>
                    <span className="text-slate-500 text-[10px]">Penalize minority errors during backpropagation.</span>
                  </div>
                </label>
              </div>

              {/* Simulated Results */}
              <div className="bg-slate-950 p-4 rounded-lg border border-slate-900 flex flex-col justify-between space-y-3 text-xs">
                <div>
                  <h5 className="font-bold text-slate-400 uppercase tracking-wider mb-2">Simulated Performance</h5>
                  
                  <div className="grid grid-cols-3 gap-2 text-center mt-1">
                    <div className="bg-slate-900 p-2 rounded border border-slate-800">
                      <span className="text-[9px] text-slate-500 uppercase block">Recall</span>
                      <span className={`text-base font-bold font-mono ${imbalanceMitigation === 'none' ? 'text-red-400' : 'text-emerald-400'}`}>
                        {performance.recall}
                      </span>
                    </div>
                    <div className="bg-slate-900 p-2 rounded border border-slate-800">
                      <span className="text-[9px] text-slate-500 uppercase block">Precision</span>
                      <span className="text-base font-bold font-mono text-sky-400">
                        {performance.precision}
                      </span>
                    </div>
                    <div className="bg-slate-900 p-2 rounded border border-slate-800">
                      <span className="text-[9px] text-slate-500 uppercase block">F1 Score</span>
                      <span className="text-base font-bold font-mono text-amber-400">
                        {performance.f1}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-[11px] text-slate-400 leading-relaxed italic bg-slate-900/50 p-2.5 rounded border border-slate-800/40">
                  {performance.description}
                </p>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
