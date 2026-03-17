const express = require("express");
const cors = require("cors");
const Blockchain = require("./blockchain");

const app = express();

app.use(cors());
app.use(express.json());

const blockchain = new Blockchain();

app.get("/blockchain", (req, res) => {
  res.json(blockchain);
});

app.post("/transaction", (req, res) => {
  const { amount, sender, recipient } = req.body;
  const transaction = blockchain.createTransaction(amount, sender, recipient);
  res.json({ message: "Transaction created", transaction });
});

app.get("/mine", (req, res) => {
  const lastBlock = blockchain.getLastBlock();
  const previousHash = lastBlock.hash;
  const blockData = {
    transactions: blockchain.pendingTransactions,
    index: lastBlock.index + 1
  };
  const nonce = blockchain.proofOfWork(previousHash, blockData);
  const hash = blockchain.hashBlock(previousHash, blockData, nonce);
  const newBlock = blockchain.createNewBlock(nonce, previousHash, hash);
  res.json({ message: "Block mined", block: newBlock });
});

module.exports = app;