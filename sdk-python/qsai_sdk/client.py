# GAAIUS MEGACHAIN Python SDK Core (Quantum-Safe AI Layer)
from web3 import Web3
from typing import Dict, Any

class GaaiusMegachainClient:
    def __init__(self, provider_url: str, contracts: Dict[str, str], private_key: str):
        self.web3 = Web3(Web3.HTTPProvider(provider_url))
        self.contracts = contracts
        self.account = self.web3.eth.account.from_key(private_key)

    def get_balance(self, address: str) -> float:
        contract = self.web3.eth.contract(
            address=self.contracts["GaaiusMegachainERC20"],
            abi=[
                {"constant":True,"inputs":[{"name":"owner","type":"address"}],"name":"balanceOf","outputs":[{"name":"","type":"uint256"}],"type":"function"},
                {"constant":True,"inputs":[],"name":"decimals","outputs":[{"name":"","type":"uint8"}],"type":"function"}
            ]
        )
        bal = contract.functions.balanceOf(address).call()
        dec = contract.functions.decimals().call()
        return bal / (10 ** dec)

    def post_job(self, budget, min_rep, timeout, dataset_cid, model_hash, params_hash, proof_type, job_type, sla_deadline, verifier):
        contract = self.web3.eth.contract(address=self.contracts["JobEscrow"], abi=[{
            "constant": False,
            "inputs": [
                {"name": "budget", "type": "uint256"},
                {"name": "minRep", "type": "uint256"},
                {"name": "timeout", "type": "uint256"},
                {"name": "datasetCID", "type": "bytes32"},
                {"name": "modelHash", "type": "bytes32"},
                {"name": "paramsHash", "type": "bytes32"},
                {"name": "proofType", "type": "uint8"},
                {"name": "jobType", "type": "string"},
                {"name": "slaDeadline", "type": "uint256"},
                {"name": "verifier", "type": "address"}
            ],
            "name": "postJob",
            "outputs": [{"name": "", "type": "uint256"}],
            "payable": True,
            "stateMutability": "payable",
            "type": "function"
        }])
        tx = contract.functions.postJob(
            budget, min_rep, timeout, dataset_cid, model_hash, params_hash,
            proof_type, job_type, sla_deadline, verifier
        ).buildTransaction({
            'from': self.account.address,
            'value': budget,
            'nonce': self.web3.eth.get_transaction_count(self.account.address)
        })
        signed = self.web3.eth.account.sign_transaction(tx, private_key=self.account.key)
        tx_hash = self.web3.eth.send_raw_transaction(signed.rawTransaction)
        return tx_hash.hex()