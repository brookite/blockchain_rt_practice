const express = require('express');
const app = express();
const cors = require('cors');
const port = 3042;
const { keccak256 } = require('ethereum-cryptography/keccak');
const { secp256k1 } = require('ethereum-cryptography/secp256k1');
const { utf8ToBytes, hexToBytes } = require('ethereum-cryptography/utils');

app.use(cors());
app.use(express.json());

const balances = {
  '0232449894cd014928231eee3fddc0d739d8b37e5ace3b3ffe538dbc00132fb761': 100,
  '02cbe12ab889e96482df37e16f57283cece23901e1c2ef0d66da127b76e1e4f72e': 50,
  '02fc913697042e45ec3b99840ee072f18bfb2a2f8e0761e2861a5bb798a0272d4b': 75,
};

app.get('/balance/:address', (req, res) => {
  const { address } = req.params;
  const balance = balances[address] || 0;
  res.send({ balance });
});

app.post('/send', (req, res) => {
  const { sender, recipient, amount, signature } = req.body;

  console.log('Received transaction:', req.body);

  // Проверка наличия подписи
  if (!signature) {
    console.log('No signature provided');
    return res.status(400).send({ message: 'Signature required!' });
  }

  try {
    // Создаем такое же сообщение, как на клиенте
    const message = JSON.stringify({
      sender: sender,
      amount: amount,
      recipient: recipient,
    });

    console.log('Message to verify:', message);

    // Хешируем сообщение
    const messageHash = keccak256(utf8ToBytes(message));

    console.log('Message hash:', messageHash);

    // Убираем префикс 0x если он есть в sender
    const cleanSender = sender.startsWith('0x') ? sender.slice(2) : sender;

    // Конвертируем публичный ключ отправителя в байты
    const senderBytes = hexToBytes(cleanSender);

    console.log('Sender bytes:', senderBytes);
    console.log('Signature:', signature);

    // Проверяем подпись
    const isSigned = secp256k1.verify(signature, messageHash, senderBytes);

    console.log('Is signed:', isSigned);

    if (!isSigned) {
      return res.status(400).send({ message: 'Invalid signature!' });
    }

    setInitialBalance(sender);
    setInitialBalance(recipient);

    if (balances[sender] < amount) {
      res.status(400).send({ message: 'Not enough funds!' });
    } else {
      balances[sender] -= amount;
      balances[recipient] += amount;
      console.log('Transaction successful. New balance:', balances[sender]);
      res.send({ balance: balances[sender] });
    }
  } catch (error) {
    console.error('Error processing transaction:', error);
    res
      .status(400)
      .send({ message: 'Transaction processing failed: ' + error.message });
  }
});

app.listen(port, () => {
  console.log(`Listening on port ${port}!`);
});

function setInitialBalance(address) {
  if (!balances[address]) {
    balances[address] = 0;
  }
}