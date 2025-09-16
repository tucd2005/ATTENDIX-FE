import { combineReducers } from "redux";
import { filterReducer } from "./slice/filter.slice";

export const rootReducers = combineReducers({
    filter: filterReducer,
})