/**
 * Seminar 2.1 Blockchain primitive
 */

const SHA256 = require('ethereum-cryptography/sha256').sha256;
const { utf8ToBytes, bytesToHex } = require('ethereum-cryptography/utils');

class Block {
  constructor(data) {
    this.data = data; // Here we simplify data, let it be just a simple string
    this.previousHash = null;
  }

  toHash() {
    const input = this.data + (this.previousHash || '0');
    const hashBytes = utf8ToBytes(input);
    return SHA256(hashBytes); // a hash as byte array
  }
}

class Blockchain {
  constructor() {
    const genesis = new Block('Genesis Block');
    genesis.previousHash = '0';
    this.chain = [genesis];
  }

  addBlock(block) {
    const previousBlock = this.chain[this.chain.length - 1];
    block.previousHash = bytesToHex(previousBlock.toHash());
    this.chain.push(block);
  }

  isValid() {
    for (let i = 1; i < this.chain.length; i++) {
      const current = this.chain[i];
      const previous = this.chain[i - 1];
      if (current.previousHash !== bytesToHex(previous.toHash())) {
        return false;
      }
    }
    return true;
  }
}

module.exports = { Block, Blockchain };
