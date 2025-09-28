import { QSAIClient } from "./index";
import { ComputeJob, NodeProfile } from "./types";

// Off-chain Job Scheduler - full orchestration logic

export class JobScheduler {
  client: QSAIClient;
  nodes: NodeProfile[] = [];
  jobs: ComputeJob[] = [];
  running: boolean = false;

  constructor(client: QSAIClient) {
    this.client = client;
  }

  async pollJobs() {
    // In practice, poll events or query contract for open jobs
    // Here, use this.jobs as a placeholder
    return this.jobs;
  }

  async pollNodes() {
    // In practice, poll events or query contract for available nodes
    return this.nodes;
  }

  async matchAndAssignJobs() {
    const jobs = await this.pollJobs();
    const nodes = await this.pollNodes();
    for (const job of jobs) {
      const node = nodes.find((n) => this.fits(job, n));
      if (node) {
        await this.assignJob(job, node);
      }
    }
  }

  fits(job: ComputeJob, node: NodeProfile) {
    return node.cpuCores >= job.cpuReq && node.gpuCores >= job.gpuReq && node.ramGB >= job.ramReq;
  }

  async assignJob(job: ComputeJob, node: NodeProfile) {
    // Call ComputeMarketplace.matchJob or JobEscrow.matchJob as needed
    // Placeholder: print assignment
    console.log(`Assigning job ${job.jobType} to node ${node.hardwareDesc}`);
  }

  async runScheduler(intervalMs: number = 10000) {
    this.running = true;
    while (this.running) {
      await this.matchAndAssignJobs();
      await new Promise((res) => setTimeout(res, intervalMs));
    }
  }

  stopScheduler() {
    this.running = false;
  }
}