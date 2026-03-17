const SHA256 = require("crypto-js/sha256");
const { v4: uuid } = require("uuid");

class Blockchain {
  constructor() {
    this.chain = [];
    this.pendingTransactions = [];
    this.createGenesisBlock();
  }

  createGenesisBlock() {
    const block = {
      index: 1,
      timestamp: Date.now(),
      transactions: [],
      nonce: 0,
      previousHash: "0",
      hash: "0"
    };

    this.chain.push(block);
  }

  getLastBlock() {
    return this.chain[this.chain.length - 1];
  }

  createTransaction(amount, sender, recipient) {
    const transaction = {
      id: uuid(),
      amount,
      sender,
      recipient
    };

    this.pendingTransactions.push(transaction);
    return transaction;
  }

  hashBlock(previousHash, blockData, nonce) {
    return SHA256(previousHash + nonce + JSON.stringify(blockData)).toString();
  }

  proofOfWork(previousHash, blockData) {
    let nonce = 0;
    let hash = this.hashBlock(previousHash, blockData, nonce);

    while (hash.substring(0, 4) !== "0000") {
      nonce++;
      hash = this.hashBlock(previousHash, blockData, nonce);
    }

    return nonce;
  }

  createNewBlock(nonce, previousHash, hash) {
    const newBlock = {
      index: this.chain.length + 1,
      timestamp: Date.now(),
      transactions: this.pendingTransactions,
      nonce,
      hash,
      previousHash
    };

    this.pendingTransactions = [];
    this.chain.push(newBlock);

    return newBlock;
  }
}

module.exports = Blockchain;