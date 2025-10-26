/**
 * Seminar 2.5 Simple Trie
 */

class TrieNode {
  constructor(key) {
    this.key = key;
    this.children = {};
    this.isWord = false;
  }
}

class Trie {
  constructor() {
    this.root = new TrieNode(null);
  }

  insert(word) {
    let node = this.root;
    for (let char of word) {
      if (!node.children[char]) {
        node.children[char] = new TrieNode(char);
      }
      node = node.children[char];
    }
    node.isWord = true;
  }

  hasNode(word) {
    let node = this.root;
    for (let char of word) {
      if (!node.children[char]) {
        return false;
      }
      node = node.children[char];
    }
    return node.isWord;
  }

  getAllNodes() {
    const nodes = [];
    function traverse(node) {
      if (node) {
        nodes.push(node);
      }
      for (let child in node.children) {
        traverse(node.children[child]);
      }
    }
    traverse(this.root);
    return nodes;
  }
}

module.exports = { Trie };
