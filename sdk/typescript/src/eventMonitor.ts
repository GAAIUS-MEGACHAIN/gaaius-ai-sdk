import { ethers } from "ethers";
import { QSAIClient } from "./index";

// Full Event Monitor - listens for all major events
export class QSAIEventMonitor {
  client: QSAIClient;

  constructor(client: QSAIClient) {
    this.client = client;
  }

  listenToAll(callbacks: {
    jobPosted?: (event: any) => void;
    proposalCreated?: (event: any) => void;
    jobMatched?: (event: any) => void;
    attestationSubmitted?: (event: any) => void;
    jobComplete?: (event: any) => void;
    jobVerified?: (event: any) => void;
    workerSlashed?: (event: any) => void;
  }) {
    if (callbacks.jobPosted) {
      this.client.jobEscrow.on("JobPosted", callbacks.jobPosted);
    }
    if (callbacks.proposalCreated) {
      this.client.dao.on("ProposalCreated", callbacks.proposalCreated);
    }
    if (callbacks.jobMatched) {
      this.client.jobEscrow.on("JobMatched", callbacks.jobMatched);
    }
    if (callbacks.attestationSubmitted) {
      this.client.jobEscrow.on("AttestationSubmitted", callbacks.attestationSubmitted);
    }
    if (callbacks.jobComplete) {
      this.client.jobEscrow.on("JobComplete", callbacks.jobComplete);
    }
    if (callbacks.jobVerified) {
      this.client.jobEscrow.on("JobVerified", callbacks.jobVerified);
    }
    if (callbacks.workerSlashed) {
      this.client.jobEscrow.on("WorkerSlashed", callbacks.workerSlashed);
    }
  }
}