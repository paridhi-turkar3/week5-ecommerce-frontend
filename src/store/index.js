import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";

// Central Redux store
export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});
