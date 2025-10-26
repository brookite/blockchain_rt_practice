import TokenComponent from './tokenComponent';
import TransactionComponent from './transactionComponent';
import WalletComponent from './walletComponent';

export default function Home() {
  return (
    <main className='min-h-screen bg-gray-50'>
      <div className='flex flex-col items-center justify-center py-8'>
        <h1 className='text-3xl font-bold mb-8'>Multichain dApp</h1>
        <WalletComponent />
        <TransactionComponent />
        <TokenComponent />
      </div>
    </main>
  );
}
