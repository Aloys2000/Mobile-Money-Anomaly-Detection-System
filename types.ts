/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MobileMoneyTransaction {
  id: string;
  timestamp: string;
  senderMsisdn: string;
  recipientMsisdn: string;
  amountUgx: number;
  network: 'MTN Mobile Money' | 'Airtel Money';
  location: string;
  deviceFingerprint: string;
  velocityTxCount1h: number; // T = 1 hour velocity
  velocityVolume1h: number; // Volume sent in past 1 hr
  networkFanIn: number; // Unique senders to this recipient in past 24h
  networkFanOut: number; // Unique recipients from this sender in past 24h
  timeOfInitiation: string; // e.g., "03:45 AM"
  // Multi-layered detection steps:
  ruleVelocityAlert: boolean;
  isolationForestScore: number; // 0.0 to 1.0 (s >= 0.6 is anomalous)
  autoencoderLoss: number; // MSE reconstruction loss
  isAnomalous: boolean;
  anomalyType: 'None' | 'Structured Smurfing' | 'Rapid Velocity Spike' | 'High Fan-Out Mule Ring' | 'Out-of-Hours Cashout';
  xaiShapValues: {
    amount: number;
    velocityTxCount: number;
    velocityVolume: number;
    fanIn: number;
    fanOut: number;
    timeOfInitiation: number;
  };
}

export interface RegulatoryRequirement {
  id: string;
  section: string;
  title: string;
  description: string;
  bouRegulation: string;
  status: 'Compliant' | 'Pending' | 'Non-Compliant';
}

export interface ActiveScenario {
  id: 'none' | 'smurfing' | 'velocity_spike' | 'mule_ring' | 'cashout';
  name: string;
  description: string;
  injectionRate: number; // Probability of injecting this anomaly type
}
