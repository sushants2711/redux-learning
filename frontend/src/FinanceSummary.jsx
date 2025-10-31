import React from 'react'
import { useSelector } from 'react-redux'

export const FinanceSummary = () => {
    const income = useSelector((state) => state.income);
    const expense = useSelector((state) => state.expenses);

    const balance = income - expense
    return (
        <>
            <h1>Finance Summary</h1>
            <hr />

            <h3>Income: $ {income}</h3>
            <h3>Expense: $ {expense}</h3>
            <h3>Balance: $ {balance}</h3>
        </>
    )
}
