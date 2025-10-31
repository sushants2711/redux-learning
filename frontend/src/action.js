
export const ADDINCOME = "ADD_INCOME"
export const ADDEXPENSE = "ADD_EXPENSE"

export const addIncome = (amount) => {
    return {
        type: ADDINCOME,
        payload: amount
    };
};

export const addExpense = (amount) => {
    return {
        type: ADDEXPENSE,
        payload: amount
    };
};