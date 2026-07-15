import { useState } from 'react';
import { Sparkles, Code2, Calculator, Info } from 'lucide-react';

export default function MathFoundations() {
  const [activeTab, setActiveTab] = useState<'math' | 'code'>('math');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-100 font-display">1. Mathematical Foundations</h2>
          <p className="text-sm text-slate-400 mt-1">
            Rigorous mathematical definitions of the core anomaly detection models.
          </p>
        </div>
        <div className="flex gap-2 bg-slate-900 border border-slate-800 p-1 rounded-lg">
          <button
            onClick={() => setActiveTab('math')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
              activeTab === 'math'
                ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Calculator className="w-3.5 h-3.5" />
            Equations & Theory
          </button>
          <button
            onClick={() => setActiveTab('code')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
              activeTab === 'code'
                ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            Python Pseudocode
          </button>
        </div>
      </div>

      {activeTab === 'math' ? (
        <div className="space-y-6 text-slate-300">
          {/* Isolation Forest SECTION */}
          <section className="bg-slate-900/40 border border-slate-800/80 rounded-xl p-5 space-y-4">
            <div className="flex items-center gap-2 text-amber-400 font-medium font-display">
              <span className="p-1 rounded bg-amber-500/10 text-xs">IF</span>
              <h3>A. Isolation Forest (iForest) Math</h3>
            </div>
            
            <p className="text-sm text-slate-400 leading-relaxed">
              Unlike traditional anomaly detection that profiles normal points and measures deviations, 
              <strong>Isolation Forest</strong> isolates anomalies directly. Since anomalies are "few and different", 
              they require fewer random splits in a binary isolation tree to isolate than normal observations.
            </p>

            <div className="space-y-4">
              {/* Formula 1: c(n) */}
              <div>
                <span className="text-xs font-semibold text-slate-400 font-mono">1. Average Path Length c(n)</span>
                <p className="text-sm text-slate-400 mt-1">
                  The average path length of an unsuccessful search in a Binary Search Tree (BST) built on <span className="font-mono">n</span> nodes. 
                  It represents the normalization factor for the path length:
                </p>
                <div className="bg-slate-950 p-4 rounded-lg my-2 font-mono text-center text-amber-300 border border-slate-900 overflow-x-auto text-sm">
                  {"c(n) = 2 \\ln(n - 1) + \\gamma - \\frac{2(n - 1)}{n}"}
                </div>
                <div className="bg-slate-900/30 p-3 rounded-lg flex items-start gap-2 border border-slate-800/40 text-xs">
                  <Info className="w-4 h-4 text-amber-500/80 shrink-0 mt-0.5" />
                  <div>
                    Where <span className="font-mono text-slate-200">\gamma \approx 0.5772156649</span> is the Euler-Mascheroni constant, 
                    and <span className="font-mono text-slate-200">\ln</span> represents the natural logarithm.
                  </div>
                </div>
              </div>

              {/* Formula 2: Anomaly Score */}
              <div>
                <span className="text-xs font-semibold text-slate-400 font-mono">2. Anomaly Scoring Function s(x, n)</span>
                <p className="text-sm text-slate-400 mt-1">
                  For an input instance vector <span className="font-mono">x</span> and a sampling dataset size <span className="font-mono">n</span>:
                </p>
                <div className="bg-slate-950 p-4 rounded-lg my-2 font-mono text-center text-amber-300 border border-slate-900 overflow-x-auto text-sm">
                  {"s(x, n) = 2^{-\\frac{E(h(x))}{c(n)}}"}
                </div>
                <div className="space-y-2 mt-2 text-sm text-slate-400">
                  <p>Where:</p>
                  <ul className="list-disc list-inside space-y-1.5 pl-2">
                    <li>
                      <span className="font-mono text-amber-400">h(x)</span> is the path length (number of edges crossed) from the root to the terminating leaf node for <span className="font-mono">x</span> in an isolation tree.
                    </li>
                    <li>
                      <span className="font-mono text-amber-400">E(h(x))</span> is the expectation of <span className="font-mono">h(x)</span> across an ensemble of isolation trees.
                    </li>
                  </ul>
                </div>
              </div>

              {/* Score Assessment */}
              <div className="bg-slate-950/40 border border-slate-800 p-4 rounded-lg space-y-2">
                <span className="text-xs font-semibold text-slate-400 font-mono uppercase tracking-wider">Score Interpretation Thresholds</span>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  <div className="bg-red-500/5 border border-red-500/15 p-3 rounded-md">
                    <span className="font-mono font-bold text-red-400 block mb-1">s(x, n) → 1.0</span>
                    If expected path length is extremely short (<span className="font-mono">E(h(x)) \to 0</span>). The instance is highly anomalous.
                  </div>
                  <div className="bg-slate-500/5 border border-slate-500/15 p-3 rounded-md">
                    <span className="font-mono font-bold text-slate-400 block mb-1">s(x, n) → 0.5</span>
                    If path length resembles the average BST depth (<span className="font-mono">E(h(x)) \to c(n)</span>). The instance is normal.
                  </div>
                  <div className="bg-emerald-500/5 border border-emerald-500/15 p-3 rounded-md">
                    <span className="font-mono font-bold text-emerald-400 block mb-1">s(x, n) → 0.0</span>
                    If path length is deep (<span className="font-mono">E(h(x)) \to n - 1</span>). Very standard node structure.
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Autoencoder Reconstruction SECTION */}
          <section className="bg-slate-900/40 border border-slate-800/80 rounded-xl p-5 space-y-4">
            <div className="flex items-center gap-2 text-amber-400 font-medium font-display">
              <span className="p-1 rounded bg-amber-500/10 text-xs">AE</span>
              <h3>B. Autoencoder Reconstruction Math</h3>
            </div>
            
            <p className="text-sm text-slate-400 leading-relaxed">
              An <strong>Autoencoder</strong> is trained in a semi-supervised fashion using <em>only normal transactions</em>. 
              It compresses input <span className="font-mono">x</span> into a latent space <span className="font-mono">{"z = f(x)"}</span> (Encoder) and reconstructs it as 
              <span className="font-mono">{"\\hat{x} = g(z)"}</span> (Decoder). Because the network cannot generalize well to out-of-distribution structures, 
              malicious transactions yield massive reconstruction errors.
            </p>

            <div className="space-y-4">
              {/* Formula 1: Loss */}
              <div>
                <span className="text-xs font-semibold text-slate-400 font-mono">1. Reconstruction Error Loss Function L</span>
                <p className="text-sm text-slate-400 mt-1">
                  The Mean Squared Error (MSE) loss for a transaction vector <span className="font-mono">x</span> of dimension <span className="font-mono">d</span>:
                </p>
                <div className="bg-slate-950 p-4 rounded-lg my-2 font-mono text-center text-amber-300 border border-slate-900 overflow-x-auto text-sm">
                  {"L(x, \\hat{x}) = || x - \\hat{x} ||^2 = \\frac{1}{d} \\sum_{j=1}^{d} (x_j - \\hat{x}_j)^2"}
                </div>
              </div>

              {/* Formula 2: Thresholding */}
              <div>
                <span className="text-xs font-semibold text-slate-400 font-mono">2. Dynamic Thresholding Strategy</span>
                <p className="text-sm text-slate-400 mt-1">
                  To prevent high false-alarm rates in highly dynamic mobile money environments, the classification threshold 
                  <span className="font-mono">\tau</span> is calibrated on the clean validation reconstruction set:
                </p>
                <div className="bg-slate-950 p-4 rounded-lg my-2 font-mono text-center text-amber-300 border border-slate-900 overflow-x-auto text-sm">
                  {"\\tau = \\mu_{L} + k \\cdot \\sigma_{L}"}
                </div>
                <div className="bg-slate-900/30 p-3 rounded-lg flex items-start gap-2 border border-slate-800/40 text-xs">
                  <Info className="w-4 h-4 text-amber-500/80 shrink-0 mt-0.5" />
                  <div>
                    Where <span className="font-mono text-slate-200">\mu_L</span> is the mean and <span className="font-mono text-slate-200">\sigma_L</span> is the 
                    standard deviation of the reconstruction losses on validation data. <span className="font-mono text-slate-200">k</span> is a tuning hyperparameter 
                    (typically <span className="font-mono">{"k \\in [3.0, 5.0]"}</span>, satisfying Chebyshev's Inequality constraints for rare outlier boundaries). 
                    If <span className="font-mono">{"L(x, \\hat{x}) > \\tau"}</span>, the transaction is marked as anomalous.
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Multi-layered Integration */}
          <section className="bg-slate-900/40 border border-slate-800/80 rounded-xl p-5 space-y-4">
            <h3 className="text-base font-semibold text-slate-200 font-display">C. Multi-Layered Sequential Architecture</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Mobile money networks process up to 10,000 transactions per second (TPS). Running deep autoencoder inferences for 
              every transaction in the primary database path is computationally prohibitive and latency-sensitive. 
              We utilize a <strong>multi-layered security funnel</strong>:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="bg-slate-950 border border-slate-800 p-4 rounded-lg relative">
                <div className="absolute -top-3 right-3 bg-slate-800 px-2 py-0.5 rounded text-slate-400 border border-slate-700 font-mono font-bold text-[10px]">
                  LAYER 1 (⚡ &lt; 2ms)
                </div>
                <h4 className="font-bold text-amber-400 mb-1">Rule-Based Velocity Gateway</h4>
                <p className="text-slate-400 leading-relaxed mt-2">
                  In-memory Redis Cache computes rolling transaction volume and frequency over user-defined T window. 
                  Immediately blocks obvious regulatory breaches (e.g., &gt; BOU UGX 20M daily limit) and simple spamming.
                </p>
              </div>

              <div className="bg-slate-950 border border-slate-800 p-4 rounded-lg relative">
                <div className="absolute -top-3 right-3 bg-slate-800 px-2 py-0.5 rounded text-slate-400 border border-slate-700 font-mono font-bold text-[10px]">
                  LAYER 2 (📡 &lt; 15ms)
                </div>
                <h4 className="font-bold text-amber-400 mb-1">Isolation Forest Scoring</h4>
                <p className="text-slate-400 leading-relaxed mt-2">
                  Ensemble of 150 isolation trees checks global multidimensional outliers (coordinates, recipient frequency changes, 
                  unusual network fan-out branches). Highly effective for structural smurfing detection.
                </p>
              </div>

              <div className="bg-slate-950 border border-slate-800 p-4 rounded-lg relative">
                <div className="absolute -top-3 right-3 bg-slate-800 px-2 py-0.5 rounded text-slate-400 border border-slate-700 font-mono font-bold text-[10px]">
                  LAYER 3 (🧠 &lt; 40ms)
                </div>
                <h4 className="font-bold text-amber-400 mb-1">Autoencoder Reconstruction</h4>
                <p className="text-slate-400 leading-relaxed mt-2">
                  Densely connected autoencoder maps normal behavior dynamics. If MSE reconstruction loss breaches threshold 
                  <span className="font-mono">\tau</span>, triggers Explainable AI (XAI) feature mapping and triggers a high-priority SOC alarm.
                </p>
              </div>
            </div>
          </section>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="bg-slate-950 rounded-xl border border-slate-800 overflow-hidden">
            <div className="bg-slate-900/60 px-4 py-3 flex items-center justify-between border-b border-slate-800">
              <span className="font-mono text-xs text-slate-400">anomaly_models.py</span>
              <span className="text-xs text-slate-500 font-mono">Python 3.10+</span>
            </div>
            <pre className="p-4 overflow-x-auto font-mono text-xs text-amber-200/90 leading-relaxed select-all">
{`import numpy as np
from typing import List, Tuple, Optional

class IsolationTree:
    """Helper representing a single random binary split isolation tree."""
    def __init__(self, depth: int, max_depth: int):
        self.depth = depth
        self.max_depth = max_depth
        self.split_feature: Optional[int] = None
        self.split_val: Optional[float] = None
        self.left: Optional['IsolationTree'] = None
        self.right: Optional['IsolationTree'] = None
        self.size = 0

def average_path_length_c(n: int) -> float:
    """
    Computes standard BST path length formula normalization factor c(n).
    c(n) = 2 * (ln(n - 1) + Euler_Mascheroni) - (2 * (n - 1) / n)
    """
    if n <= 1:
        return 0.0
    if n == 2:
        return 1.0
    euler_mascheroni = 0.5772156649
    return 2.0 * (np.log(n - 1) + euler_mascheroni) - (2.0 * (n - 1) / n)

def compute_path_length_h(x: np.ndarray, tree: IsolationTree) -> float:
    """
    Recursively descends isolation tree to find path length h(x).
    """
    if tree.left is None or tree.right is None or tree.depth >= tree.max_depth:
        # leaf node reached, apply average path length for remaining node size
        return tree.depth + average_path_length_c(tree.size)
    
    feature_val = x[tree.split_feature]
    if feature_val < tree.split_val:
        return compute_path_length_h(x, tree.left)
    else:
        return compute_path_length_h(x, tree.right)

def calculate_anomaly_score_s(x: np.ndarray, forest: List[IsolationTree], n: int) -> float:
    """
    Computes Isolation Forest anomaly score s(x, n) in [0, 1].
    s(x, n) = 2^(- E(h(x)) / c(n))
    """
    path_lengths = [compute_path_length_h(x, tree) for tree in forest]
    expected_path_length = np.mean(path_lengths)
    c_n = average_path_length_c(n)
    
    if c_n == 0:
        return 0.5
    return float(2.0 ** (-expected_path_length / c_n))


class AutoencoderDetector:
    """
    Evaluates reconstruction error anomalies from neural architecture weights.
    """
    def __init__(self, threshold: float = 1.85):
        self.threshold = threshold # tau = mean_loss + k * std_loss
        
    def forward_inference(self, x: np.ndarray, weights: dict) -> np.ndarray:
        """
        Forward propagation through deep autoencoder: Encode -> Decode.
        """
        # Encoder Layer 1
        h1 = np.tanh(np.dot(x, weights['W1']) + weights['b1'])
        # Latent space bottleneck
        z = np.tanh(np.dot(h1, weights['W2']) + weights['b2'])
        # Decoder Layer 1
        h2 = np.tanh(np.dot(z, weights['W3']) + weights['b3'])
        # Reconstructed output x_hat
        x_hat = np.dot(h2, weights['W4']) + weights['b4']
        return x_hat

    def compute_mse_reconstruction_loss(self, x: np.ndarray, x_hat: np.ndarray) -> float:
        """
        L = || x - x_hat ||^2 = Mean squared error reconstruction loss.
        """
        return float(np.mean(np.square(x - x_hat)))

    def evaluate_transaction(self, x: np.ndarray, weights: dict) -> Tuple[float, bool]:
        """
        Calculates loss and determines anomaly status relative to calibrated threshold.
        """
        x_hat = self.forward_inference(x, weights)
        reconstruction_loss = self.compute_mse_reconstruction_loss(x, x_hat)
        is_anomalous = reconstruction_loss > self.threshold
        return reconstruction_loss, is_anomalous
`}
            </pre>
          </div>
          <div className="bg-slate-900/30 p-4 border border-slate-800 rounded-lg text-xs text-slate-400 leading-relaxed">
            <span className="font-bold text-amber-500 block mb-1">Architecture Alignment:</span>
            In a streaming pipeline, these inference computations are executed sequentially in real time. 
            The parameters for Isolation Forest and Autoencoders are exported from offline pipelines in Vertex AI 
            and cached inside the low-latency processing cluster to guarantee sub-50ms execution times.
          </div>
        </div>
      )}
    </div>
  );
}
