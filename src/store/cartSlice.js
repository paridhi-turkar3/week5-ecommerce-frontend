import { createSlice } from "@reduxjs/toolkit";

/*
  Load cart data from localStorage when app starts.
  If no data exists, initialize with an empty array.
*/
const initialState = {
  items: JSON.parse(localStorage.getItem("cartItems")) || [],
};

// Cart slice manages all cart-related state and logic
const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // Add item to cart or increase quantity if item already exists
    addToCart(state, action) {
      const existingItem = state.items.find(
        (item) => item.id === action.payload.id
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }

      // Persist updated cart to localStorage
      localStorage.setItem("cartItems", JSON.stringify(state.items));
    },

    // Remove an item completely from the cart
    removeFromCart(state, action) {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );

      // Persist updated cart to localStorage
      localStorage.setItem("cartItems", JSON.stringify(state.items));
    },

    // Update quantity of an item (quantity must be greater than 0)
    updateQuantity(state, action) {
      const { id, quantity } = action.payload;
      const product = state.items.find((item) => item.id === id);

      if (product && quantity > 0) {
        product.quantity = quantity;
      }

      // Persist updated cart to localStorage
      localStorage.setItem("cartItems", JSON.stringify(state.items));
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity } =
  cartSlice.actions;

export default cartSlice.reducer;


