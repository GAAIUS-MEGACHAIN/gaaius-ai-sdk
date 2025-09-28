// Quantum-Safe AI Blockchain TypeScript SDK - Full Implementation

import { ethers, Contract, ContractTransaction, providers } from "ethers";
import { EventEmitter } from "events";
import * as types from "./types";

// ----- Contract ABIs (partial, for brevity; load full ABIs in practice) -----
import GaaiusMegachainERC20Abi from "./abis/GaaiusMegachainERC20.json";
import QuantumSafeVerifierAbi from "./abis/QuantumSafeVerifier.json";
import DaoGovAbi from "./abis/DaoGov.json";
import JobEscrowAbi from "./abis/JobEscrow.json";
import ComputeMarketplaceAbi from "./abis/ComputeMarketplace.json";
import GaaiusMegachainStakingAbi from "./abis/GaaiusMegachainStaking.json";

// ----- SDK Core -----

export class QSAIClient extends EventEmitter {
  provider: providers.Provider;
  signer: ethers.Signer | null;
  contracts: types.ContractAddresses;
  erc20: Contract;
  verifier: Contract;
  dao: Contract;
  jobEscrow: Contract;
  market: Contract;
  staking: Contract;

  constructor(
    provider: providers.Provider,
    signer: ethers.Signer | null,
    contracts: types.ContractAddresses
  ) {
    super();
    this.provider = provider;
    this.signer = signer;
    this.contracts = contracts;
  this.erc20 = new Contract(contracts.GaaiusMegachainERC20, GaaiusMegachainERC20Abi, signer || provider);
    this.verifier = new Contract(contracts.QuantumSafeVerifier, QuantumSafeVerifierAbi, signer || provider);
    this.dao = new Contract(contracts.DaoGov, DaoGovAbi, signer || provider);
    this.jobEscrow = new Contract(contracts.JobEscrow, JobEscrowAbi, signer || provider);
    this.market = new Contract(contracts.ComputeMarketplace, ComputeMarketplaceAbi, signer || provider);
  this.staking = new Contract(contracts.GaaiusMegachainStaking, GaaiusMegachainStakingAbi, signer || provider);
  }

  // --------- Token ----------
  async getBalance(address: string): Promise<string> {
    const bal = await this.erc20.balanceOf(address);
    const dec = await this.erc20.decimals();
    return ethers.utils.formatUnits(bal, dec);
  }
  async transfer(to: string, amount: string): Promise<ContractTransaction> {
    if (!this.signer) throw new Error("Signer required");
    return await this.erc20.transfer(to, ethers.utils.parseUnits(amount, await this.erc20.decimals()));
  }

  // --------- PQ Key Registry ----------
  async registerPQKeys(keys: types.PQKeyTuple): Promise<ContractTransaction> {
    if (!this.signer) throw new Error("Signer required");
    return await this.verifier.registerPQKeys(keys.kyber, keys.dilithium, keys.sphincs);
  }
  async registerECDSAKey(pubKey: string): Promise<ContractTransaction> {
    if (!this.signer) throw new Error("Signer required");
    return await this.verifier.registerECDSAKey(pubKey);
  }
  async isHybridRegistered(user: string): Promise<boolean> {
    return await this.verifier.isHybridRegistered(user);
  }

  // --------- Staking ----------
  async stake(params: types.StakeParams): Promise<ContractTransaction> {
    if (!this.signer) throw new Error("Signer required");
    return await this.staking.stake(ethers.utils.parseUnits(params.amount, 18), params.delegatee);
  }
  async unstake(amount: string): Promise<ContractTransaction> {
    if (!this.signer) throw new Error("Signer required");
    return await this.staking.unstake(ethers.utils.parseUnits(amount, 18));
  }
  async accrueRewards(user: string): Promise<string> {
    const reward = await this.staking.accrueRewards(user);
    return ethers.utils.formatUnits(reward, 18);
  }
  async registerNode(): Promise<ContractTransaction> {
    if (!this.signer) throw new Error("Signer required");
    return await this.staking.registerNode();
  }

  // --------- Compute Marketplace ----------
  async registerNodeProfile(profile: types.NodeProfile): Promise<ContractTransaction> {
    if (!this.signer) throw new Error("Signer required");
    return await this.market.registerNode(
      profile.cpuCores, profile.gpuCores, profile.ramGB, profile.vramGB, profile.bandwidth, profile.hardwareDesc
    );
  }
  async postComputeJob(job: types.ComputeJob): Promise<ContractTransaction> {
    if (!this.signer) throw new Error("Signer required");
    return await this.market.postJob(
      job.jobType, job.cpuReq, job.gpuReq, job.ramReq, job.duration, job.pricePerSec
    );
  }
  async matchJob(jobId: number, node: string): Promise<ContractTransaction> {
    if (!this.signer) throw new Error("Signer required");
    return await this.market.matchJob(jobId, node);
  }
  async completeJob(jobId: number, rating: number): Promise<ContractTransaction> {
    if (!this.signer) throw new Error("Signer required");
    return await this.market.completeJob(jobId, rating);
  }

  // --------- Job Escrow ----------
  async postJob(order: types.JobOrderParams): Promise<ContractTransaction> {
    if (!this.signer) throw new Error("Signer required");
    return await this.jobEscrow.postJob(
      ethers.utils.parseUnits(order.budget, 18),
      order.minRep,
      order.timeout,
      order.datasetCID,
      order.modelHash,
      order.paramsHash,
      order.proofType,
      order.jobType,
      order.slaDeadline,
      order.verifier,
      { value: ethers.utils.parseUnits(order.budget, 18) }
    );
  }
  async matchJobEscrow(jobId: number, workers: string[], seeds: string[]): Promise<ContractTransaction> {
    if (!this.signer) throw new Error("Signer required");
    return await this.jobEscrow.matchJob(jobId, workers, seeds);
  }
  async startJob(ticketId: number): Promise<ContractTransaction> {
    if (!this.signer) throw new Error("Signer required");
    return await this.jobEscrow.startJob(ticketId);
  }
  async submitAttestation(
    ticketId: number,
    resultCID: string,
    attestation: string,
    proofType: number
  ): Promise<ContractTransaction> {
    if (!this.signer) throw new Error("Signer required");
    return await this.jobEscrow.submitAttestation(
      ticketId,
      resultCID,
      attestation,
      proofType
    );
  }
  async completeJobEscrow(jobId: number): Promise<ContractTransaction> {
    if (!this.signer) throw new Error("Signer required");
    return await this.jobEscrow.completeJob(jobId);
  }
  async verifyJob(jobId: number, verified: boolean): Promise<ContractTransaction> {
    if (!this.signer) throw new Error("Signer required");
    return await this.jobEscrow.verifyJob(jobId, verified);
  }
  async slashWorker(ticketId: number, reason: string): Promise<ContractTransaction> {
    if (!this.signer) throw new Error("Signer required");
    return await this.jobEscrow.slashWorker(ticketId, reason);
  }
  async cancelJob(jobId: number): Promise<ContractTransaction> {
    if (!this.signer) throw new Error("Signer required");
    return await this.jobEscrow.cancelJob(jobId);
  }

  // --------- Governance ----------
  async createProposal(desc: string, target: string, callData: string, typ: number): Promise<ContractTransaction> {
    if (!this.signer) throw new Error("Signer required");
    return await this.dao.createProposal(desc, target, callData, typ);
  }
  async vote(proposalId: number, support: boolean): Promise<ContractTransaction> {
    if (!this.signer) throw new Error("Signer required");
    return await this.dao.vote(proposalId, support);
  }
  async executeProposal(proposalId: number): Promise<ContractTransaction> {
    if (!this.signer) throw new Error("Signer required");
    return await this.dao.executeProposal(proposalId);
  }
  async cancelProposal(proposalId: number): Promise<ContractTransaction> {
    if (!this.signer) throw new Error("Signer required");
    return await this.dao.cancelProposal(proposalId);
  }

  // --------- Events & Monitoring ----------
  subscribeToJobPosted(callback: (data: any) => void): void {
    this.jobEscrow.on("JobPosted", (jobId, client, jobType, budget, event) => {
      callback({ jobId, client, jobType, budget, event });
    });
  }
  subscribeToProposal(callback: (data: any) => void): void {
    this.dao.on("ProposalCreated", (id, proposer, typ, desc, start, event) => {
      callback({ id, proposer, typ, desc, start, event });
    });
  }
  // Add more event subscriptions as needed

  // --------- Utility ---------
  static async fromMnemonic(
    mnemonic: string,
    contracts: types.ContractAddresses,
    rpc: string
  ) {
    const provider = new ethers.providers.JsonRpcProvider(rpc);
    const wallet = ethers.Wallet.fromMnemonic(mnemonic).connect(provider);
    return new QSAIClient(provider, wallet, contracts);
  }
  static async fromPrivateKey(
    key: string,
    contracts: types.ContractAddresses,
    rpc: string
  ) {
    const provider = new ethers.providers.JsonRpcProvider(rpc);
    const wallet = new ethers.Wallet(key, provider);
    return new QSAIClient(provider, wallet, contracts);
  }
  static async readonly(
    contracts: types.ContractAddresses,
    rpc: string
  ) {
    const provider = new ethers.providers.JsonRpcProvider(rpc);
    return new QSAIClient(provider, null, contracts);
  }
}

export * from "./types";