# GAAIUS MEGACHAIN API Reference

## Python SDK
- `GaaiusMegachainClient`: Connect, get balance, post jobs, stake, interact with contracts.
- Usage:
```python
from qsai_sdk.client import GaaiusMegachainClient
client = GaaiusMegachainClient(provider_url, contracts, private_key)
balance = client.get_balance(address)
```

## Rust SDK
- `QSAIClient`: Async contract calls, quantum-safe logic, job posting, staking.
- Usage:
```rust
let client = QSAIClient { ... };
let bal = client.get_balance(address).await?;
```

## TypeScript SDK
- `QSAIClient`: Full contract APIs, PQ key registry, staking, compute marketplace.
- Usage:
```typescript
const client = new QSAIClient(provider, signer, contracts);
const bal = await client.getBalance(address);
```

## Common Patterns
- All SDKs support contract interaction, job posting, staking, PQ key registry, compute marketplace.
- See respective README files for more details and advanced usage.
