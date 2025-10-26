import { useState } from 'react';
import md5 from 'blueimp-md5';

const RobokassaPayment = () => {
  const [amount, setAmount] = useState('');

  const handlePayment = () => {
    const merchantLogin = 'demo'; // Тестовый логин Robokassa
    const outSum = amount || '1'; // Сумма платежа
    const invId = Math.floor(Math.random() * 100000); // ID заказа
    const description = 'Test payment';
    const password1 = 'password1'; // Тестовый пароль
    const crc = md5(`${merchantLogin}:${outSum}:${invId}:${password1}`);

    // Формируем ссылку на Robokassa
    const url = `https://auth.robokassa.ru/Merchant/Index.aspx?MerchantLogin=${merchantLogin}&OutSum=${outSum}&InvId=${invId}&Desc=${description}&SignatureValue=${crc}`;

    // Перенаправляем пользователя на Robokassa
    window.location.href = url;
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Оплата через Robokassa</h2>
      <input
        type='number'
        placeholder='Сумма'
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <button onClick={handlePayment} style={{ marginLeft: '10px' }}>
        Оплатить
      </button>
    </div>
  );
};

export default RobokassaPayment;
