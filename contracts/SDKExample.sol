// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

// Example contract for SDK repo
contract SDKExample {
    event ExampleEvent(address indexed sender, string message);
    function emitExample(string calldata message) external {
        emit ExampleEvent(msg.sender, message);
    }
}
