import { useState } from 'react';
import { 
  FolderTree, 
  Settings, 
  GitMerge, 
  Boxes, 
  FileCode, 
  TestTube, 
  Shuffle, 
  Code2, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';

export default function ProductionPatterns() {
  const [activeTab, setActiveTab] = useState<'patterns' | 'decoupled' | 'testing'>('patterns');
  const [activePatternTab, setActivePatternTab] = useState<'strategy' | 'adapter' | 'registry'>('strategy');
  
  // Shadow Mode Simulator State
  const [isSimulatingShadow, setIsSimulatingShadow] = useState<boolean>(false);
  const [simulationLogs, setSimulationLogs] = useState<string[]>([]);
  const [primaryDetectionCount, setPrimaryDetectionCount] = useState<number>(0);
  const [shadowDetectionCount, setShadowDetectionCount] = useState<number>(0);

  const startShadowSimulation = () => {
    setIsSimulatingShadow(true);
    setSimulationLogs([
      "[SYSTEM] Initializing Shadow Mode evaluation stream...",
      "[SYSTEM] Loading Primary Model: XGBoost-v2-Uganda-BOU",
      "[SYSTEM] Loading Shadow Model: Autoencoder-v3.1-Unsupervised-Deep",
      "[REGISTRY] Active strategies registered: VelocityMetric, NetworkFanIn, NetworkFanOut."
    ]);
    setPrimaryDetectionCount(0);
    setShadowDetectionCount(0);

    let counter = 0;
    const interval = setInterval(() => {
      if (counter >= 6) {
        clearInterval(interval);
        setIsSimulatingShadow(false);
        setSimulationLogs(prev => [
          ...prev,
          "[SYSTEM] Simulation completed. Deviation Metric (Jensen-Shannon): 0.042 - Within acceptable thresholds.",
          "[METRIC] Primary detected: " + (primaryDetectionCount + 1) + " anomalies. Shadow detected: " + (shadowDetectionCount + 2) + " anomalies."
        ]);
        setPrimaryDetectionCount(p => p + 1);
        setShadowDetectionCount(s => s + 2);
        return;
      }

      const msisdn = `256778${Math.floor(100000 + Math.random() * 900000)}`;
      const randAmount = Math.floor(100000 + Math.random() * 4000000);
      
      let primaryAlert = false;
      let shadowAlert = false;
      let logMsg = "";

      if (counter === 1) {
        // High frequency velocity taking place
        primaryAlert = true;
        shadowAlert = true;
        logMsg = `[INCOMING] Tx ${msisdn} - UGX ${randAmount.toLocaleString()} | Frequency: 15 tx/hr. RULE: PRIMARY=FLAGGED, SHADOW=FLAGGED. Perfect alignment.`;
        setPrimaryDetectionCount(p => p + 1);
        setShadowDetectionCount(s => s + 1);
      } else if (counter === 3) {
        // Subtle outlier in device fingerprint, missed by rule-based primary, caught by deep shadow model
        primaryAlert = false;
        shadowAlert = true;
        logMsg = `[INCOMING] Tx ${msisdn} - UGX 15,000 | Unusual device swap detected. RULE: PRIMARY=PASSED, SHADOW=FLAGGED (Out-of-distribution reconstruction loss). Deviation detected!`;
        setShadowDetectionCount(s => s + 1);
      } else {
        logMsg = `[INCOMING] Tx ${msisdn} - UGX ${randAmount.toLocaleString()} | Standard pattern. PRIMARY=PASSED, SHADOW=PASSED.`;
      }

      setSimulationLogs(prev => [...prev, logMsg]);
      counter++;
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-100 font-display">5. Design Patterns & Service Decoupling</h2>
          <p className="text-sm text-slate-400 mt-1">
            Production refactoring blueprint representing a highly modular, service-oriented architecture (SOA) for enterprise financial backends.
          </p>
        </div>
        
        {/* Tab Controls */}
        <div className="flex gap-2 bg-slate-900 border border-slate-800 p-1 rounded-lg shrink-0">
          <button
            onClick={() => setActiveTab('patterns')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
              activeTab === 'patterns'
                ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Boxes className="w-3.5 h-3.5" />
            Software Patterns
          </button>
          <button
            onClick={() => setActiveTab('decoupled')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
              activeTab === 'decoupled'
                ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <GitMerge className="w-3.5 h-3.5" />
            Pipeline Decoupling
          </button>
          <button
            onClick={() => setActiveTab('testing')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
              activeTab === 'testing'
                ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <TestTube className="w-3.5 h-3.5" />
            Testing & Shadow Mode
          </button>
        </div>
      </div>

      {activeTab === 'patterns' ? (
        <div className="space-y-6 text-slate-300">
          
          {/* Design Patterns Introduction and Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Pattern Navigation Selector */}
            <div className="lg:col-span-4 space-y-3">
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Select Architecture Pattern</h4>
              
              <button
                onClick={() => setActivePatternTab('strategy')}
                className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-start gap-3 ${
                  activePatternTab === 'strategy'
                    ? 'bg-amber-500/10 border-amber-500/20 text-amber-400'
                    : 'bg-slate-950/40 border-slate-900 text-slate-400 hover:text-slate-200'
                }`}
              >
                <Shuffle className="w-4 h-4 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <span className="font-bold block text-slate-200">Strategy Pattern</span>
                  <span className="text-[10px] opacity-80 mt-0.5 block">Abstracting streaming features (Velocity & Network graph).</span>
                </div>
              </button>

              <button
                onClick={() => setActivePatternTab('adapter')}
                className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-start gap-3 ${
                  activePatternTab === 'adapter'
                    ? 'bg-amber-500/10 border-amber-500/20 text-amber-400'
                    : 'bg-slate-950/40 border-slate-900 text-slate-400 hover:text-slate-200'
                }`}
              >
                <Boxes className="w-4 h-4 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <span className="font-bold block text-slate-200">Adapter Pattern</span>
                  <span className="text-[10px] opacity-80 mt-0.5 block">Interchangeable model inferences (iForest, Autoencoder, Rules).</span>
                </div>
              </button>

              <button
                onClick={() => setActivePatternTab('registry')}
                className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-start gap-3 ${
                  activePatternTab === 'registry'
                    ? 'bg-amber-500/10 border-amber-500/20 text-amber-400'
                    : 'bg-slate-950/40 border-slate-900 text-slate-400 hover:text-slate-200'
                }`}
              >
                <Settings className="w-4 h-4 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <span className="font-bold block text-slate-200">Registry Pattern</span>
                  <span className="text-[10px] opacity-80 mt-0.5 block">Dynamic instantiation from configurations.</span>
                </div>
              </button>
            </div>

            {/* Pattern Code and Explanation Box */}
            <div className="lg:col-span-8 space-y-4">
              
              {activePatternTab === 'strategy' && (
                <div className="space-y-4">
                  <div className="bg-slate-900/40 border border-slate-800 p-4 rounded-xl space-y-2">
                    <h4 className="text-sm font-semibold text-slate-200 font-display">Strategy Pattern for Modular Feature Extraction</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Instead of calculating features inside monolithic loops, we encapsulate each feature inside an independent strategy. 
                      This prevents variable leaks, facilitates localized memory buffers, and simplifies the deployment of brand new fraud signals.
                    </p>
                  </div>

                  <div className="bg-slate-950 rounded-xl border border-slate-800 overflow-hidden">
                    <div className="bg-slate-900/60 px-4 py-2.5 flex items-center justify-between border-b border-slate-800 text-[10px]">
                      <span className="font-mono text-slate-400">features/base.py</span>
                      <span className="text-slate-500 font-mono">Python 3.10+</span>
                    </div>
                    <pre className="p-4 overflow-x-auto font-mono text-[11px] text-amber-200/90 leading-relaxed max-h-[350px]">
{`from abc import ABC, abstractmethod
from typing import Any, Dict

class FeatureExtractor(ABC):
    """Abstract Strategy Base Class for all real-time financial signals."""
    
    @abstractmethod
    def extract(self, tx: Dict[str, Any], context: Dict[str, Any]) -> float:
        """Calculates and returns the specific numerical feature."""
        pass


class VelocityMetric(FeatureExtractor):
    """Calculates transaction frequency over a time window T."""
    def __init__(self, window_seconds: int = 3600):
        self.window_seconds = window_seconds

    def extract(self, tx: Dict[str, Any], context: Dict[str, Any]) -> float:
        # Context holds the in-memory window aggregates from Redis/Dataflow
        return float(context.get("velocity_count_1h", 1.0))


class NetworkFanIn(FeatureExtractor):
    """Calculates in-degree nodes representing convergent cash transfers."""
    def extract(self, tx: Dict[str, Any], context: Dict[str, Any]) -> float:
        return float(context.get("network_fan_in_24h", 1.0))


class NetworkFanOut(FeatureExtractor):
    """Calculates out-degree nodes representing money mule distribution hubs."""
    def extract(self, tx: Dict[str, Any], context: Dict[str, Any]) -> float:
        return float(context.get("network_fan_out_24h", 1.0))
`}
                    </pre>
                  </div>
                </div>
              )}

              {activePatternTab === 'adapter' && (
                <div className="space-y-4">
                  <div className="bg-slate-900/40 border border-slate-800 p-4 rounded-xl space-y-2">
                    <h4 className="text-sm font-semibold text-slate-200 font-display">Adapter Pattern for Model Agnostic Inferences</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Our system evaluates transactions using three completely different modeling paradigms: rules, tree forests, and deep neural nets. 
                      The ModelAdapter forces all models to conform to a unified interface, decoupling ML libraries from our core engine.
                    </p>
                  </div>

                  <div className="bg-slate-950 rounded-xl border border-slate-800 overflow-hidden">
                    <div className="bg-slate-900/60 px-4 py-2.5 flex items-center justify-between border-b border-slate-800 text-[10px]">
                      <span className="font-mono text-slate-400">models/adapters.py</span>
                      <span className="text-slate-500 font-mono">Python 3.10+</span>
                    </div>
                    <pre className="p-4 overflow-x-auto font-mono text-[11px] text-amber-200/90 leading-relaxed max-h-[350px]">
{`from abc import ABC, abstractmethod
from typing import Dict, Any, Tuple

class ModelAdapter(ABC):
    """Unified interface for all rule systems and machine learning models."""
    
    @abstractmethod
    def predict(self, feature_vector: Dict[str, float]) -> Tuple[float, bool]:
        """
        Returns:
            Tuple[float, bool]: (anomaly_score_or_loss, is_flagged)
        """
        pass


class IsolationForestAdapter(ModelAdapter):
    """Wraps the ensemble isolation tree model."""
    def __init__(self, model_bin_path: str):
        self.model = self._load_model(model_bin_path)

    def _load_model(self, path: str):
        # Vertex AI / local binary loading logic
        return None

    def predict(self, feature_vector: Dict[str, float]) -> Tuple[float, bool]:
        # Translate Dict to numpy arrays and evaluate s(x, n)
        score = 0.72  # Simulated Isolation Forest path length score
        threshold = 0.60
        return score, score >= threshold


class AutoencoderAdapter(ModelAdapter):
    """Wraps PyTorch or TensorFlow neural autoencoders."""
    def __init__(self, weights_path: str, threshold: float = 1.85):
        self.weights = weights_path
        self.threshold = threshold

    def predict(self, feature_vector: Dict[str, float]) -> Tuple[float, bool]:
        # Compute latent bottleneck and MSE loss
        loss = 2.45
        return loss, loss >= self.threshold
`}
                    </pre>
                  </div>
                </div>
              )}

              {activePatternTab === 'registry' && (
                <div className="space-y-4">
                  <div className="bg-slate-900/40 border border-slate-800 p-4 rounded-xl space-y-2">
                    <h4 className="text-sm font-semibold text-slate-200 font-display">Dynamic Strategy and Model Registries</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Rather than hardcoding instances, we build an extensible Registry. 
                      This allows engineers to load new features and models directly from a configuration file, 
                      redefining routing structures without modifying code.
                    </p>
                  </div>

                  <div className="bg-slate-950 rounded-xl border border-slate-800 overflow-hidden">
                    <div className="bg-slate-900/60 px-4 py-2.5 flex items-center justify-between border-b border-slate-800 text-[10px]">
                      <span className="font-mono text-slate-400">core/registry.py</span>
                      <span className="text-slate-500 font-mono">Python 3.10+</span>
                    </div>
                    <pre className="p-4 overflow-x-auto font-mono text-[11px] text-amber-200/90 leading-relaxed max-h-[350px]">
{`from typing import Dict, Type, Any
from features.base import FeatureExtractor

class FeatureRegistry:
    """Central dynamic registry for transactional signals."""
    _registry: Dict[str, Type[FeatureExtractor]] = {}

    @classmethod
    def register(cls, name: str, extractor_cls: Type[FeatureExtractor]):
        cls._registry[name] = extractor_cls

    @classmethod
    def get(cls, name: str, **kwargs) -> FeatureExtractor:
        if name not in cls._registry:
            raise ValueError(f"Feature '{name}' not found in registry.")
        return cls._registry[name](**kwargs)

# Dynamic instantiation inside the orchestrator:
class FeatureEngine:
    def __init__(self, config: Dict[str, Any]):
        self.extractors = []
        for feature_name, params in config.get("active_features", {}).items():
            # Resolves and instantiates the strategy with params
            self.extractors.append(FeatureRegistry.get(feature_name, **params))

    def compute_all(self, tx: Dict[str, Any], ctx: Dict[str, Any]) -> Dict[str, float]:
        features = {}
        for extractor in self.extractors:
            name = extractor.__class__.__name__
            features[name] = extractor.extract(tx, ctx)
        return features
`}
                    </pre>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>
      ) : activeTab === 'decoupled' ? (
        <div className="space-y-6 text-slate-300">
          
          {/* Decoupled Pipeline Section */}
          <section className="bg-slate-900/40 border border-slate-800/80 rounded-xl p-5 space-y-4">
            <h3 className="text-base font-semibold text-slate-200 font-display">Decoupled Processing Pipeline Stages</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              To support clean cloud execution (e.g., in Google Cloud Run or Cloud Functions), our mobile money stream is completely 
              partitioned into 5 pure, stateless, and sequential stages. If the "Enrichment" fails, we fall back gracefully; 
              if the "Inference" throws an error, the transactions are audited but allowed to settle to prevent telco-wide freezes.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-3 text-xs">
              {/* Step 1 */}
              <div className="bg-slate-950 p-3.5 border border-slate-900 rounded-xl space-y-2">
                <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 font-mono text-[9px] font-bold">STAGE 1</span>
                <h4 className="font-bold text-slate-200">Ingestion</h4>
                <p className="text-[11px] text-slate-500 leading-normal">
                  Stateless receiver processes raw telco webhooks, sanitizes formats, verifies TLS digital signatures, and fires payload to Pub/Sub queues.
                </p>
              </div>

              {/* Step 2 */}
              <div className="bg-slate-950 p-3.5 border border-slate-900 rounded-xl space-y-2">
                <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 font-mono text-[9px] font-bold">STAGE 2</span>
                <h4 className="font-bold text-slate-200">Transformation</h4>
                <p className="text-[11px] text-slate-500 leading-normal">
                  Apache Beam splits streaming batches, parses date formats to discrete hour indicators, and structures transaction schema vectors.
                </p>
              </div>

              {/* Step 3 */}
              <div className="bg-slate-950 p-3.5 border border-slate-900 rounded-xl space-y-2">
                <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 font-mono text-[9px] font-bold">STAGE 3</span>
                <h4 className="font-bold text-slate-200">Enrichment</h4>
                <p className="text-[11px] text-slate-500 leading-normal">
                  Orchestrator queries in-memory Redis buffers in parallel to pull rolling velocity records (1h, 24h) and network fan-in/fan-out metrics.
                </p>
              </div>

              {/* Step 4 */}
              <div className="bg-slate-950 p-3.5 border border-slate-900 rounded-xl space-y-2">
                <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 font-mono text-[9px] font-bold">STAGE 4</span>
                <h4 className="font-bold text-slate-200">Inference</h4>
                <p className="text-[11px] text-slate-500 leading-normal">
                  Models evaluate the enriched vectors. Isolation Forest and Autoencoder output raw floats representing distance and reconstruction MSE.
                </p>
              </div>

              {/* Step 5 */}
              <div className="bg-slate-950 p-3.5 border border-slate-900 rounded-xl space-y-2">
                <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 font-mono text-[9px] font-bold">STAGE 5</span>
                <h4 className="font-bold text-slate-200">Translation</h4>
                <p className="text-[11px] text-slate-500 leading-normal">
                  Decoupled alert service evaluates raw math parameters, queries localized rule dictionaries, and outputs structured human statements.
                </p>
              </div>
            </div>
          </section>

          {/* Folder Structure of decoupled system */}
          <section className="bg-slate-900/40 border border-slate-800/80 rounded-xl p-5 space-y-4">
            <div className="flex items-center gap-2 text-amber-400 font-medium font-display">
              <FolderTree className="w-4 h-4" />
              <h3>Recommended Production Folder Structure</h3>
            </div>
            
            <p className="text-sm text-slate-400 leading-relaxed">
              This layout guarantees clean packaging, easy dockerization, and allows dev groups to work independently on core platform 
              architecture vs machine learning research pipelines.
            </p>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-900 text-xs font-mono text-amber-200/80 space-y-1 overflow-x-auto leading-relaxed">
              <div>uganda-mobile-money-detection/</div>
              <div>├── config.yaml                     # Pipeline composition setting</div>
              <div>├── core/                           # Ingestion and routing engines</div>
              <div>│   ├── __init__.py</div>
              <div>│   ├── pipeline.py                 # Core workflow pipeline stage dispatcher</div>
              <div>│   ├── dependency_injection.py     # Wire up providers and containers</div>
              <div>│   └── registry.py                 # Dynamic strategies registry</div>
              <div>├── features/                       # Strategy pattern feature classes</div>
              <div>│   ├── __init__.py</div>
              <div>│   ├── base.py                     # FeatureExtractor abstract base</div>
              <div>│   ├── velocity.py                 # Velocity aggregate strategies</div>
              <div>│   └── network.py                  # Graph fan-in / fan-out classes</div>
              <div>├── models/                         # Adapter pattern implementation</div>
              <div>│   ├── __init__.py</div>
              <div>│   ├── base.py                     # ModelAdapter abstract class</div>
              <div>│   ├── rules.py                    # Legacy/Layer 1 hard rules</div>
              <div>│   ├── iforest.py                  # Isolation Forest wrapper</div>
              <div>│   └── autoencoder.py              # Neural network inference adapter</div>
              <div>└── translators/                    # Decoupled notification layers</div>
              <div>    ├── __init__.py</div>
              <div>    └── bou_alert_translator.py     # Conversion of scores to BOU regulations</div>
            </div>
          </section>

        </div>
      ) : (
        <div className="space-y-6 text-slate-300">
          
          {/* Dependency Injection & Testability */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed text-slate-400">
            <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-amber-400 font-semibold font-display text-sm">
                <FileCode className="w-4 h-4" />
                <h3>Easy Unit-Testing via Dependency Injection</h3>
              </div>
              <p>
                By avoiding hardcoded models inside our orchestrator class, we can easily inject 
                <strong>mock adapters</strong> during test suits. Testing features independently is achieved by passing isolated transaction dictionary frames and verifying expected numerical aggregations:
              </p>
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-900 text-[10px] font-mono text-amber-200/95 overflow-x-auto">
{`def test_velocity_extractor_basic():
    # Arrange
    extractor = VelocityMetric(window_seconds=3600)
    tx = {"amount_ugx": 100000}
    context = {"velocity_count_1h": 12.0}
    
    # Act
    metric = extractor.extract(tx, context)
    
    # Assert
    assert metric == 12.0`}
              </div>
            </div>

            <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-amber-400 font-semibold font-display text-sm">
                <Shuffle className="w-4 h-4" />
                <h3>Decoupled "Shadow Mode" Strategy</h3>
              </div>
              <p>
                How do we deploy a new machine learning algorithm in a financial network where a false-positive can block thousands of merchants? 
                Our decoupled structure supports <strong>Shadow Deployments</strong>. 
                The core runner duplicates incoming transaction events to the "Shadow Model" (a new autoencoder, for example). 
                The shadow prediction and SHAP details are written to compliance log files but <em>never</em> sent to the active gateway block paths. 
                Architects can evaluate behavior metrics for 30 days prior to swapping the primary adapter.
              </p>
            </div>
          </div>

          {/* Interactive Shadow Mode Simulator */}
          <section className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-4">
            <div>
              <h3 className="text-base font-semibold text-slate-100 font-display">Active-Active Shadow Mode Simulator</h3>
              <p className="text-xs text-slate-400 mt-1">
                Run our Decoupled Registry Orchestrator to monitor how live transactions are parallelly evaluated by Primary Rules vs Shadow Deep Models.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Simulation Configuration details */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-900 text-xs flex flex-col justify-between">
                <div className="space-y-3">
                  <span className="font-mono text-[10px] text-slate-500 uppercase tracking-wider block">Running Framework Parameters</span>
                  
                  <div className="space-y-1.5">
                    <span className="text-slate-300 block font-semibold">Primary Adapter:</span>
                    <span className="font-mono bg-slate-900 text-slate-400 px-2.5 py-1 rounded block border border-slate-800">
                      Rule-Based Velocity + XGBoost v2
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-slate-300 block font-semibold">Shadow Adapter:</span>
                    <span className="font-mono bg-slate-900 text-slate-400 px-2.5 py-1 rounded block border border-slate-800">
                      Autoencoder v3.1 (Unsupervised Deep MSE)
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-slate-300 block font-semibold">Evaluation Mode:</span>
                    <span className="font-mono bg-slate-900 text-slate-400 px-2.5 py-1 rounded block border border-slate-800">
                      Silent-Shadow logs database (No block output)
                    </span>
                  </div>
                </div>

                <button
                  onClick={startShadowSimulation}
                  disabled={isSimulatingShadow}
                  className="w-full mt-4 py-2 bg-amber-500 hover:bg-amber-600 disabled:bg-slate-800 text-slate-950 font-bold font-mono rounded text-xs transition-all flex items-center justify-center gap-2"
                >
                  {isSimulatingShadow ? (
                    <>
                      <Shuffle className="w-3.5 h-3.5 animate-spin" />
                      Evaluating Stream...
                    </>
                  ) : (
                    <>
                      <Shuffle className="w-3.5 h-3.5" />
                      Trigger Shadow Stream
                    </>
                  )}
                </button>
              </div>

              {/* Real-time simulation log output */}
              <div className="lg:col-span-2 bg-slate-950 rounded-xl border border-slate-900 overflow-hidden flex flex-col h-[230px]">
                <div className="bg-slate-900/60 px-4 py-2 flex items-center justify-between border-b border-slate-800 text-[9px] font-mono">
                  <span className="text-slate-400">active_shadow_stream.log</span>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-slate-500">Channel Active</span>
                  </div>
                </div>

                <div className="flex-1 p-3 overflow-y-auto font-mono text-[10px] text-amber-200/90 space-y-1 scrollbar-thin select-all">
                  {simulationLogs.length > 0 ? (
                    simulationLogs.map((log, i) => {
                      const isAlert = log.includes("FLAGGED") || log.includes("Deviation");
                      return (
                        <div key={i} className={isAlert ? 'text-red-400 font-semibold' : 'text-slate-300'}>
                          {log}
                        </div>
                      );
                    })
                  ) : (
                    <div className="text-slate-500 text-center py-16">
                      Click "Trigger Shadow Stream" to feed transactional frames through the registered orchestrator.
                    </div>
                  )}
                </div>
              </div>

            </div>
          </section>

        </div>
      )}
    </div>
  );
}
