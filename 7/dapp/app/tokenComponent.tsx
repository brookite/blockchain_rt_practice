'use client';
import { getContract, Address } from 'viem';
import { contractAbi } from './abi';
import { ConnectWalletClient } from './client';
import { useState } from 'react';

export default function TokenComponent() {
  const [contractAddress, setContractAddress] = useState('');
  const [tokenId, setTokenId] = useState('');

  const setValue = (setter: any) => (evt: any) => setter(evt.target.value);

  async function buttonClick() {
    try {
      const walletClient = ConnectWalletClient();
      const checkedAddress = contractAddress as Address;

      const contract = getContract({
        address: checkedAddress,
        abi: contractAbi,
        client: walletClient,
      });

      const symbol = await contract.read.symbol();
      const name = await contract.read.name();

      const token_id = BigInt(tokenId);
      const owner = await contract.read.ownerOf([token_id]);

      alert(
        `Symbol: ${symbol}\nName: ${name}\nOwner of token_id ${token_id}: ${owner}`
      );
    } catch (error) {
      alert(`Error: ${error}`);
    }
  }

  return (
    <div className='card'>
      <label>
        Contract Address:
        <input
          placeholder='0xae2a37b60b7af7fcca8167df617f82a34f22719c'
          value={contractAddress}
          onChange={setValue(setContractAddress)}
        />
      </label>
      <br />
      <label>
        Token Id:
        <input
          placeholder='1'
          value={tokenId}
          onChange={setValue(setTokenId)}
        />
      </label>
      <button
        className='px-8 py-2 rounded-md flex flex-row items-center justify-center bg-blue-500 text-white hover:bg-blue-600'
        onClick={buttonClick}
      >
        <h1 className='text-center'>Get Token Info</h1>
      </button>
    </div>
  );
}
