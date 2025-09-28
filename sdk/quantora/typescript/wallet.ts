import { Wallet, utils as EthUtils } from 'ethers';

export class GaaiusMegachainWallet {
  wallet: Wallet;

  static createRandom() {
  return new GaaiusMegachainWallet(Wallet.createRandom());
  }
  static fromMnemonic(mnemonic: string) {
  return new GaaiusMegachainWallet(Wallet.fromMnemonic(mnemonic));
  }
  static fromPrivateKey(pk: string) {
  return new GaaiusMegachainWallet(new Wallet(pk));
  }
  constructor(wallet: Wallet) {
    this.wallet = wallet;
  }
  address() {
    return this.wallet.address;
  }
  signTx(tx: any) {
    return this.wallet.signTransaction(tx);
  }
  exportMnemonic() {
    return this.wallet.mnemonic?.phrase;
  }
  // Hardware wallet, QR, Ledger support: TODO
}
