import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { addExpense, addIncome } from './action';

export const IncomeExpenseForm = () => {
    const dispatch = useDispatch();
    const [amount, setAmount] = useState(0);

    const handleAddIncome = () => {
        dispatch(addIncome(parseFloat(amount)));
        setAmount(0)
    };

    const handleAddExpense = () => {
        dispatch(addExpense(parseFloat(amount)));
        setAmount(0)
    };

    return (
        <>
            <input type="number" name="number" id="number" onChange={(e) => setAmount(e.target.value)} value={amount} />
            <button onClick={handleAddIncome}>Add Income</button>
            <button onClick={handleAddExpense}>Add Expense</button>
        </>
    )
}
