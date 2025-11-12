import React, { useEffect, useState } from 'react'

export default function History({transactions}) {

    return (
        <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">History</h2>
            <hr className="border-gray-300 mb-4" />
            <ul>
                {
                    !!transactions &&
                    transactions.map(transaction => (
                        <li key={transaction.id} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg mb-2 shadow-sm">
                            <span className="text-gray-700">{ transaction.name }</span>
                            <span className="text-red-600 font-semibold">{transaction.amount}</span>
                        </li>
                    ))
                }
            </ul>
        </div>
    )
}
