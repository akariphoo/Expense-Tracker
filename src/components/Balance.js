import React from 'react'

export default function Balance({transactions}) {
    return (
        <div className="bg-gray-100 p-4 rounded-lg mb-6">
            <h3 className="text-lg font-semibold text-gray-700">Your Balance</h3>
            <span className="text-2xl font-bold text-gray-900">
                {
                    !!transactions &&
                    transactions.reduce((acc, transaction) => acc + transaction.amount, 0)
                }
            </span>
        </div>
    )
}
