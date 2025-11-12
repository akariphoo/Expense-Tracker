import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid"; // Import uuid for unique ID generation

export default function TransactionForm({ addTransaction }) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");

  const submitTransaction = async (e) => {
    e.preventDefault();

    // Create a new transaction object
    const transaction = {
      id: uuidv4(), // Generate a unique ID
      name,
      amount: +amount, // Convert amount to a number
    };

    try {
      // Add the transaction to the UI immediately (optimistic update)
      addTransaction(transaction);

      // Send a POST request to JSON Server
      const response = await fetch("http://localhost:3002/transactions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(transaction),
      });

      if (!response.ok) {
        throw new Error("Failed to add transaction");
      }

      const data = await response.json();
      console.log("Transaction added:", data);

      // Clear the form fields after successful submission
      setName("");
      setAmount("");
    } catch (error) {
      console.error("Error adding transaction:", error);

      // If the request fails, remove the transaction from the UI
      addTransaction((prevTransactions) =>
        prevTransactions.filter((t) => t.id !== transaction.id)
      );
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-4">New Transaction</h2>
      <hr className="border-gray-300 mb-4" />
      <form onSubmit={submitTransaction}>
        {/* Text Input */}
        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-2" htmlFor="transaction_name">
            Text
          </label>
          <input
            type="text"
            id="transaction_name"
            name="transaction_name"
            placeholder="Enter text..."
            onChange={(e) => setName(e.target.value)}
            value={name}
            className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Amount Input */}
        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-2" htmlFor="amount">
            Amount
          </label>
          <span className="block text-sm text-gray-500 mb-2">
            (negative - expense, positive + income)
          </span>
          <input
            type="number"
            id="amount"
            placeholder="Enter amount..."
            onChange={(e) => setAmount(e.target.value)}
            value={amount}
            className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Add Transaction
        </button>
      </form>
    </div>
  );
}