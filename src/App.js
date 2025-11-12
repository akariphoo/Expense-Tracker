import logo from './logo.svg';
import './App.css';
import TotalIncomOutcome from './components/TotalIncomOutcome';
import Balance from './components/Balance';
import History from './components/History';
import TransactionForm from './components/TransactionForm';
import { useEffect, useState } from 'react';

function App() {
  let [transactions, setTransactions] = useState([]);

  useEffect(() => {
      fetch("http://localhost:3002/transactions")
          .then(res => res.json())
          .then(data => {
              setTransactions(data);
          })
  }, [])

  let addTransaction = (newtransaction) => {
    console.log(newtransaction);
    setTransactions((prevTransactions) => [...prevTransactions, newtransaction]);
  }

  return (
    <>
      <div className="max-w-md mx-auto bg-white shadow-lg rounded-lg p-6">
        {/* Title */}
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Expense Tracker
        </h2>

        {/* Balance Section */}
        <Balance transactions={transactions}/>

        {/* Income and Outcome Section */}
        <TotalIncomOutcome transactions={transactions}/>

        {/* History Section */}
        <History transactions={transactions} />

        {/* New Transaction Section */}
        <TransactionForm addTransaction={addTransaction}/>
      </div>
    </>

  );
}

export default App;
