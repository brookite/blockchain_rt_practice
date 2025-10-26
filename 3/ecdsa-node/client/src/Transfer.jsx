import { useState } from "react";
import server from "./server";
import { keccak256 } from "ethereum-cryptography/keccak";
import * as secp from "ethereum-cryptography/secp256k1";
import { utf8ToBytes, hexToBytes } from "ethereum-cryptography/utils";

function Transfer({ address, setBalance, privateKey }) {
  const [sendAmount, setSendAmount] = useState("");
  const [recipient, setRecipient] = useState("");

  const setValue = (setter) => (evt) => setter(evt.target.value);

  async function transfer(evt) {
    evt.preventDefault();

    if (!privateKey) {
      alert("Please enter your private key in the wallet section first!");
      return;
    }

    try {
      // Создаем строку из всех полей транзакции
      const message = JSON.stringify({
        sender: address,
        amount: parseInt(sendAmount),
        recipient: recipient
      });
      
      console.log("Message to sign:", message);
      
      // Хешируем всю транзакцию
      const messageHash = keccak256(utf8ToBytes(message));
      
      console.log("Message hash:", messageHash);
      
      // Убираем префикс 0x если он есть
      const cleanKey = privateKey.trim().startsWith('0x') 
        ? privateKey.trim().slice(2) 
        : privateKey.trim();
      
      // Конвертируем приватный ключ из hex в байты
      const privateKeyBytes = hexToBytes(cleanKey);
      
      // Подписываем хеш приватным ключом
      const signature = secp.secp256k1.sign(messageHash, privateKeyBytes);
      
      console.log("Signature:", signature.toCompactHex());
      
      const transaction = {
        sender: address,
        amount: parseInt(sendAmount),
        recipient: recipient,
        signature: signature.toCompactHex()
      };

      console.log("Sending transaction:", transaction);

      const {
        data: { balance },
      } = await server.post(`send`, transaction);
      
      setBalance(balance);
      
      // Очищаем поля после успешной отправки
      setSendAmount("");
      setRecipient("");
      
      alert("Transaction successful!");
    } catch (ex) {
      console.error("Transfer error:", ex);
      alert(ex.response?.data?.message || ex.message || "Transaction failed!");
    }
  }

  return (
    <form className="container transfer" onSubmit={transfer}>
      <h1>Send Transaction</h1>

      <label>
        Send Amount
        <input
          placeholder="1, 2, 3..."
          value={sendAmount}
          onChange={setValue(setSendAmount)}
        ></input>
      </label>

      <label>
        Recipient
        <input
          placeholder="Type an address, for example: 0x2"
          value={recipient}
          onChange={setValue(setRecipient)}
        ></input>
      </label>

      <input type="submit" className="button" value="Transfer" />
    </form>
  );
}

export default Transfer;
