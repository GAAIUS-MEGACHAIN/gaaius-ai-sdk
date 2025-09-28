# QSAI TypeScript SDK

This SDK provides robust, production-ready TypeScript/Node.js bindings for the Quantum-Safe AI Blockchain protocol.

## Features

- Full contract coverage: token, staking, PQ registry, governance, compute marketplace, job escrow
- Event monitoring, job and proposal subscriptions
- Worker agent toolkit and off-chain job scheduler logic
- Connect via private key, mnemonic, or readonly
- Node interaction (RPC)
- Dashboard integration
- AI/ML integration

## Quick Start

```sh
npm install qsai-sdk
```

## Example Usage

```typescript
import { NodeClient } from 'qsai-sdk';

const client = new NodeClient('http://localhost:8080');
client.getBlock(1).then(console.log);
```

## See also

- [Full API docs](./src/)