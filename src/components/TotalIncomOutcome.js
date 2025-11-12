import React from 'react'

export default function TotalIncomOutcome({ transactions }) {
    const totalIncome = transactions
        .filter((transaction) => transaction.amount > 0)
        .reduce((acc, transaction) => acc + transaction.amount, 0);
    const totalOutcome = transactions
        .filter((transaction) => transaction.amount < 0)
        .reduce((acc, transaction) => acc + transaction.amount, 0);

    return (
        <div className="flex justify-between gap-4 mb-6">
            {/* Income Section */}
            <div className="bg-green-100 p-4 rounded-lg flex-1 text-center">
                <h3 className="text-lg font-semibold text-green-700">Income</h3>
                <span className="text-xl font-bold text-green-900">{totalIncome}</span>
            </div>

            {/* Outcome Section */}
            <div className="bg-red-100 p-4 rounded-lg flex-1 text-center">
                <h3 className="text-lg font-semibold text-red-700">Outcome</h3>
                <span className="text-xl font-bold text-red-900">{totalOutcome}</span>
            </div>
        </div>
    )
}
