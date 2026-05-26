import { configureStore } from "@reduxjs/toolkit";
import searchReducer from "./slices/searchSlice";

export const store = configureStore({
  reducer: {
    search: searchReducer,
  },
});

export const getState = store.getState;
export const dispatch = store.dispatch;
