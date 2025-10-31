import { ADDEXPENSE, ADDINCOME } from "./action";

const initialState = {
    income: 0,
    expenses: 0
};

export const financeReducer = (state = initialState, action) => {
    switch (action.type) {
        case ADDINCOME:
            return {
                ...state, income: state.income + action.payload
            };
        case ADDEXPENSE:
            return {
                ...state, expenses: state.expenses + action.payload
            };
        default:
            return state
    }
}