# AISEV Rust SDK

This SDK provides Rust crates for native integration with the AISEV node, runtime, and contracts.

## Example Usage
```rust
use qsai_sdk::NodeClient;

let client = NodeClient::new("http://localhost:8080");
let block = client.get_block(1).unwrap();
println!("{:?}", block);
```

## Features
- Node interaction (RPC)
- Runtime integration
- Contract calls
- AI/ML integration

## See also
- [Full API docs](./src/)
