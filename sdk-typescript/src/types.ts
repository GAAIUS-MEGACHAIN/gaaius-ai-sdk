// Types for QSAI TypeScript SDK

export interface ContractAddresses {
  GaaiusMegachainERC20: string;
  QuantumSafeVerifier: string;
  DaoGov: string;
  JobEscrow: string;
  ComputeMarketplace: string;
  GaaiusMegachainStaking: string;
}

export type PQKeyTuple = {
  kyber: string;
  dilithium: string;
  sphincs: string;
};

export interface StakeParams {
  amount: string;
  delegatee: string;
}

export interface NodeProfile {
  cpuCores: number;
  gpuCores: number;
  ramGB: number;
  vramGB: number;
  bandwidth: number;
  hardwareDesc: string;
}

export interface ComputeJob {
  jobType: string;
  cpuReq: number;
  gpuReq: number;
  ramReq: number;
  duration: number;
  pricePerSec: number;
}

export interface JobOrderParams {
  budget: string;
  minRep: number;
  timeout: number;
  datasetCID: string;
  modelHash: string;
  paramsHash: string;
  proofType: number;
  jobType: string;
  slaDeadline: number;
  verifier: string;
}