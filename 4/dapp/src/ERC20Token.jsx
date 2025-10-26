import { ethers } from 'ethers';
import { useEffect, useState } from 'react';

// Это адрес реального ERC20 токена в сети Sepolia (например, USDC testnet)
const tokenContractAddress = '0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238';

// ABI для стандарта ERC20
const erc20Abi = [
  'function name() view returns (string)',
  'function symbol() view returns (string)',
  'function decimals() view returns (uint8)',
  'function totalSupply() view returns (uint256)',
  'function balanceOf(address account) view returns (uint256)',
];

function ERC20Token({ provider }) {
  const [tokenName, setTokenName] = useState('');
  const [tokenSymbol, setTokenSymbol] = useState('');
  const [decimals, setDecimals] = useState(0);
  const [totalSupply, setTotalSupply] = useState('0');
  const [address, setAddress] = useState('');
  const [balance, setBalance] = useState('0');

  useEffect(() => {
    async function loadTokenInfo() {
      try {
        const contract = new ethers.Contract(
          tokenContractAddress,
          erc20Abi,
          provider
        );

        // Получаем базовую информацию о токене
        const name = await contract.name();
        setTokenName(name);

        const symbol = await contract.symbol();
        setTokenSymbol(symbol);

        const dec = await contract.decimals();
        setDecimals(dec);

        const supply = await contract.totalSupply();
        const formattedSupply = ethers.formatUnits(supply, dec);
        setTotalSupply(formattedSupply);

        console.log('Token loaded:', {
          name,
          symbol,
          decimals: dec,
          totalSupply: formattedSupply,
        });
      } catch (err) {
        console.error('Error loading token info:', err);
      }
    }

    loadTokenInfo();
  }, [provider]);

  async function checkBalance() {
    if (!address) return;

    try {
      const contract = new ethers.Contract(
        tokenContractAddress,
        erc20Abi,
        provider
      );
      const bal = await contract.balanceOf(address);
      const formattedBalance = ethers.formatUnits(bal, decimals);
      setBalance(formattedBalance);
      console.log('Balance:', formattedBalance);
    } catch (err) {
      console.error('Error checking balance:', err);
      setBalance('0');
    }
  }

  function handleAddressChange(evt) {
    setAddress(evt.target.value);
  }

  return (
    <div className='container'>
      <h1>ERC20 Token Info</h1>

      <div className='block-details'>
        <p>Token Name: {tokenName}</p>
        <p>Symbol: {tokenSymbol}</p>
        <p>Decimals: {decimals}</p>
        <p>
          Total Supply: {totalSupply} {tokenSymbol}
        </p>
        <p>Contract: {tokenContractAddress}</p>
      </div>

      <div style={{ marginTop: '20px' }}>
        <label>
          Check Balance for Address:
          <input
            placeholder='Enter address'
            value={address}
            onChange={handleAddressChange}
          />
        </label>
        <button className='button' onClick={checkBalance}>
          Check Balance
        </button>
        {balance !== '0' && (
          <div className='balance'>
            Balance: {balance} {tokenSymbol}
          </div>
        )}
      </div>
    </div>
  );
}

export default ERC20Token;
