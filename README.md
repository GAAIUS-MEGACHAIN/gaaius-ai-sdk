# Quantum‑Safe AI Blockchain — Engineering Blueprint

## Table of Contents

- [1. Vision & Principles](#1-vision--principles)
- [2. Layered Architecture](#2-layered-architecture)
- [3. Consensus: PoS + PoUW](#3-consensus-pos--pouw)
- [4. Anti‑ASIC Design](#4-anti-asic-design)
- [5. Quantum‑Safe Cryptography](#5-quantum-safe-cryptography)
- [6. Compute Marketplace](#6-compute-marketplace)
- [7. Economics & Pricing](#7-economics--pricing)
- [8. Miner/Worker Modes](#8-minerworker-modes)
- [9. Hardware Profiles](#9-hardware-profiles)
- [10. Sandboxing & Runtimes](#10-sandboxing--runtimes)
- [11. Developer & User APIs](#11-developer--user-apis)
- [12. Governance](#12-governance)
- [13. Tokenomics](#13-tokenomics)
- [14. Reputation & SLAs](#14-reputation--slas)
- [15. Privacy & Compliance](#15-privacy--compliance)
- [16. Oracles & Data Integrity](#16-oracles--data-integrity)
- [17. Reference Workflows](#17-reference-workflows)
- [18. Client & Node Software](#18-client--node-software)
- [19. Parameters & Defaults](#19-parameters--defaults)
- [20. Pseudocode & Algorithms](#20-pseudocode--algorithms)
- [21. Upgradeability](#21-upgradeability)
- [22. Security](#22-security)
- [23. Ecosystem Incentives](#23-ecosystem-incentives)
- [24. Roadmap](#24-roadmap)
- [25. Glossary](#25-glossary)
- [26. File Structure](#26-file-structure)
- [27. Deployment](#27-deployment)
- [28. License & Contact](#28-license--contact)

---

## 1. Vision & Principles

- Secure ledger + AI/compute cloud in one chain.
- CPU/GPU mining only; ASIC resistance via memory-hard PoUW and algo churn.
- Quantum-safe from day one: hybrid signatures/crypto.
- Community sets marketplace prices/fees. 1 wallet = 1 ballot.
- Miners always switch to highest-yield (mining or useful work).
- Every on-chain object is implementation-oriented.

---

## 2. Layered Architecture

1. **Consensus**: Hybrid PoS (validators) + PoUW (workers). BFT finality, epochs, slots.
2. **Compute Marketplace**: On-chain order books, job escrow, slashing, payouts.
3. **Execution VMs**: EVM/WASM dual support. System contracts in WASM.
4. **Storage**: Offchain (IPFS/Arweave), on-chain commitments, ZK proofs.
5. **Networking**: libp2p, gossip subnets for blocks, jobs, proofs.
6. **Security**: WASM/OCI sandbox, optional TEE, deterministic metering.

---

## 3. Consensus: PoS + PoUW

- Slots = 2s. Epoch = 600 slots (~20 min).
- Validators: stake coin, run consensus, get base+job fees.
- Workers: submit useful compute proofs, or mine PoUW if idle.
- Block: includes txs, job events, attestations.
- Finality: <6 slots probabilistic, <2 epochs economic.
- PoUW credits: rewarded per attestation, convertible to coin.
- Epoch reward split: PoS (60–80%), PoUW (20–40%), dynamic.

---

## 4. Anti‑ASIC Design

- Memory-hard: RandomX-NG (CPU), ProgPoW-2/KawPoW-X (GPU), epoch VRF rotation.
- Algo churn: quarterly, on-chain parameter micro-forks.
- Useful-work jobs are always ASIC-resistant by design.

---

## 5. Quantum‑Safe Cryptography

- Dual (ECDSA + Dilithium) signatures at launch.
- Kyber-768 for P2P/session keys.
- Sphincs+ for cold storage and system keys.
- Hybrid key registry, on-chain.
- PQ Merkle for block commitments.

---

## 6. Compute Marketplace

- **Actors**: Clients, Scheduler, Workers, Verifiers, Oracle, Escrow.
- On-chain: JobOrder, MatchCommit, Ticket, Attestation, SLA, Payout, Slash.
- Flow: client posts order, escrow locks, match engine assigns, tickets issued, execution in sandbox, verification, settlement, slashing.
- Proofs: deterministic hash, zkML, redundancy, TEE.

---

## 7. Economics & Pricing

- Price = Base × Demand (bonding curve) × Hardware × SLA.
- Fee split: Workers (85%), Validators (10%), Treasury (5%), Burn (0–10%, DAO-tunable).
- Block rewards: halving every 4yr, tail emission after 20yr.

---

## 8. Miner/Worker Modes

- Nodes auto-switch: job yield > mining? → Service mode; else, Mining mode.
- Global safeguard: PoUW reward share auto-increases if mining participation drops.

---

## 9. Hardware Profiles

- Node probes CPU, GPU (model, VRAM), RAM, bandwidth, IOPS.
- Standardized profiles: CPU-L/M/H, GPU-L/M/H/XL, tensor/bfloat flags.

---

## 10. Sandboxing & Runtimes

- Containers: OCI, eBPF seccomp, read-only images.
- WASM: Deterministic for portable jobs; kernel DSL → WASM.
- Resource metering: cgroup, signed usage receipts.

---

## 11. Developer & User APIs

- JSON-RPC: postJob, estimatePrice, getJobStatus, cancelJob.
- Worker RPC: claimTickets, sendHeartbeat, submitAttestation.
- Validator RPC: getAttestations, slashWorker.

---

## 12. Governance

- 1 wallet = 1 ballot; quadratic voting option.
- Quorum, on-chain execution, admin time-lock, emergency council.
- Proposal types: standard, upgrade, emergency.

---

## 13. Tokenomics

- Max supply: 20T (example); public/foundation/grants/genesis split.
- Halving: 4yr; tail emission after 20yr.
- Staking APY: 8–24%, dynamic.
- Job burn: 2% default.

---

## 14. Reputation & SLAs

- Reputation: EWMA of on-time, verification, dispute.
- SLA tiers: Bronze/Silver/Gold; price multipliers.
- Disputes: verifiers/arbitrators, slashing, refunds.

---

## 15. Privacy & Compliance

- zkID for PII; TEE+encryption for private jobs; audit trails with view keys.

---

## 16. Oracles & Data Integrity

- Multi-feed price oracles, dataset oracles, model cards, revenue split for authors.

---

## 17. Reference Workflows

- AI training: k-of-n redundancy, attestation, payout.
- Inference: batching, streaming, periodic settlement.
- Rendering: asset partitioning, per-frame bounty, stitched by verifier.

---

## 18. Client & Node Software

- Core node: consensus, P2P, PQ crypto.
- Validator: staking, slashing, proposal.
- Worker: hardware probe, ticket engine, container runtime.
- Scheduler: off-chain matcher + on-chain commitments.
- Explorer: price, job queue, GPU map.

---

## 19. Parameters & Defaults

- Slot: 2s; Epoch: 20min; PoS min stake: 50K; Worker bond: 1–3%; Redundancy: k=2 of n=3 (standard).

---

## 20. Pseudocode & Algorithms

```python
def decide_mode(state):
    mining = state.estimate_mining_yield_per_hour()
    jobs   = state.estimate_job_yield_per_hour(risk_discount=0.9)
    if jobs > mining * 1.05:
        return 'SERVICE'
    return 'MINING'
```
```python
def M_demand(q, q0, alpha, k):
    from math import tanh
    return 1 + alpha * tanh((q - q0) / k)
```
Attestation hash: `H = keccak256(ticketId || resultCID || usageReceipt || proof)`

---

## 21. Upgradeability

- System contracts with time-lock, audit window.
- PQ phase plan: hybrid → PQ-only.
- Algo churn calendar auto-updates.

---

## 22. Security

- Economic: Sybil via lockups, zk uniqueness.
- Worker: redundancy, spot re-exec, bonding, slashing.
- DDoS: P2P rate-limits, quota per wallet.

---

## 23. Ecosystem Incentives

- Grants: treasury for zkML, model curation.
- Revenue-share: model authors.
- Hackathons: client diversity.

---

## 24. Roadmap

- Q1: Testnet-A (PoS+PoUW; basic market; hybrid PQ)
- Q2: Testnet-B (redundant checks; DAO v1; auto-switching)
- Q3: Mainnet-beta (treasury; TEE; zkID alpha)
- Q4: Mainnet-1.0 (algo churn; zkML proofs; enterprise SLAs)

---

## 25. Glossary

- PoS: Proof-of-Stake
- PoUW: Proof-of-Useful-Work
- DAO: Decentralized Autonomous Organization
- PQ: Post-Quantum
- SLA: Service Level Agreement
- TEE: Trusted Execution Environment
- EWMA: Exponentially Weighted Moving Average

---

## 26. File Structure

```
contracts/
  AiSevERC20.sol
  QuantumSafeVerifier.sol
  DaoGov.sol
  JobEscrow.sol
  ComputeMarketplace.sol
  AiSevStaking.sol
  MoveVMStub.sol
README.md
```

---

## 27. Deployment

1. Clone, audit, deploy contracts (EVM chain).
2. Register PQ keys.
3. DApps: call JSON-RPC, WASM or EVM ABI.
4. Node: run hardware probe, auto-switcher, ticket engine.

---

## 28. License & Contact

MIT License

Contact: info@yourchain.org | Telegram: @qsaichain | Discord: /invite/qsaichain

---