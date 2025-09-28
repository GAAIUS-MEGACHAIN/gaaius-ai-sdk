import { QSAIClient } from "./index";
import { NodeProfile, PQKeyTuple } from "./types";

// Worker Node Client - full agent for registration and job handling

export class WorkerClient {
  client: QSAIClient;
  profile: NodeProfile;
  pqKeys: PQKeyTuple;
  registered: boolean = false;

  constructor(client: QSAIClient, profile: NodeProfile, pqKeys: PQKeyTuple) {
    this.client = client;
    this.profile = profile;
    this.pqKeys = pqKeys;
  }

  async setup() {
    // Register PQ keys and node profile if not already registered
    if (!(await this.client.isHybridRegistered(await this.address()))) {
      await this.client.registerPQKeys(this.pqKeys);
    }
    if (!this.registered) {
      await this.client.registerNodeProfile(this.profile);
      this.registered = true;
    }
  }

  async address(): Promise<string> {
    const signer = this.client.signer;
    if (!signer) throw new Error("No signer");
    return await signer.getAddress();
  }

  async claimAndExecuteJobs() {
    // In full implementation, poll on-chain jobs and claim those matching node profile
    // This is a placeholder; implement actual logic per your off-chain scheduler
    // For each assigned job, call startJob, execute, submitAttestation
  }

  async submitAttestation(ticketId: number, resultCID: string, attestation: string, proofType: number) {
    return this.client.submitAttestation(ticketId, resultCID, attestation, proofType);
  }
}