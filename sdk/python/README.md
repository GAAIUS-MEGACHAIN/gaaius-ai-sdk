# AISEV Python SDK

This SDK provides Python bindings for interacting with the AISEV node, job scheduler, and smart contracts.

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
