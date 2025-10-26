import server from './server';
import * as secp from 'ethereum-cryptography/secp256k1';
import { toHex, hexToBytes } from 'ethereum-cryptography/utils';

function Wallet({
  address,
  setAddress,
  balance,
  setBalance,
  privateKey,
  setPrivateKey,
}) {
  async function onChange(evt) {
    const privateKeyInput = evt.target.value.trim();
    setPrivateKey(privateKeyInput);

    if (!privateKeyInput) {
      setAddress('');
      setBalance(0);
      return;
    }

    try {
      // Убираем префикс 0x если он есть
      const cleanKey = privateKeyInput.startsWith('0x')
        ? privateKeyInput.slice(2)
        : privateKeyInput;

      // Проверяем что это валидная hex строка
      if (!/^[0-9a-fA-F]{64}$/.test(cleanKey)) {
        throw new Error('Private key must be 64 hex characters');
      }

      // Конвертируем приватный ключ из hex в байты
      const privateKeyBytes = hexToBytes(cleanKey);

      // Получаем публичный ключ
      const publicKey = secp.secp256k1.getPublicKey(privateKeyBytes);
      const address = toHex(publicKey);

      setAddress(address);

      if (address) {
        const {
          data: { balance },
        } = await server.get(`balance/${address}`);
        setBalance(balance);
      } else {
        setBalance(0);
      }
    } catch (error) {
      console.error('Invalid private key:', error.message);
      setAddress('');
      setBalance(0);
    }
  }

  return (
    <div className='container wallet'>
      <h1>Your Wallet</h1>

      <label>
        Private Key
        <input
          placeholder='Type your private key (64 hex characters)'
          value={privateKey}
          onChange={onChange}
        ></input>
      </label>

      {address && <div className='address'>Address: {address}</div>}
      <div className='balance'>Balance: {balance}</div>
    </div>
  );
}

export default Wallet;
