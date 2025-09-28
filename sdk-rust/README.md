# GAAIUS MEGACHAIN Rust SDK

**Note:** This SDK is for the GAAIUS MEGACHAIN core blockchain. For AI/compute modules, see the AISEV layer documentation.

This SDK provides Rust crates for native integration with the GAAIUS MEGACHAIN node, runtime, and contracts.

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
