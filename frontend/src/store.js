import { createStore } from "redux"
import { financeReducer } from "./financeReducer"
import { loggerMiddleware } from "./loggerMiddleware"
import { applyMiddleware } from "redux"

export default createStore(financeReducer, applyMiddleware(loggerMiddleware));