# GAAIUS MEGACHAIN Python SDK

**Note:** This SDK is for the GAAIUS MEGACHAIN core blockchain. For AI/compute modules, see the AISEV layer documentation.

This SDK provides Python bindings for interacting with the GAAIUS MEGACHAIN node, job scheduler, and smart contracts.

## Example Usage
```python
from qsai_sdk import NodeClient

client = NodeClient("http://localhost:8080")
block = client.get_block(1)
print(block)
```

## Features
- Node interaction (RPC)
- Job scheduling
- Contract calls
- AI/ML integration

## See also
- [Full API docs](./qsai_sdk/)
