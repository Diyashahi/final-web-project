// import { createSlice } from "@reduxjs/toolkit";

// const initialState = localStorage.getItem("cart")
//   ? JSON.parse(localStorage.getItem("cart"))
//   : {
//       cartItems: [],
//       shippingAddress: {},
//     };

// const cartSlice = createSlice({
//   name: "cart",
//   initialState,
//   reducers: {
//     addToCart: (state, action) => {
//       const item = action.payload;
//       const foundItem = state.cartItems.find((i) => i.id == item.id);
//       if (foundItem) {
//         state.cartItems = state.cartItems.map((i) =>
//           i.id == foundItem.id ? item : i
//         );
//       } else state.cartItems = [...state.cartItems, item];
//       localStorage.setItem("cart", JSON.stringify(state));
//     },
//     removeCartItem: () => {},
//   },
// });

// export const { addToCart, removeCartItem } = cartSlice.actions;
// export default cartSlice.reducer;
import { createSlice } from "@reduxjs/toolkit";

const initialState = localStorage.getItem("cart")
  ? JSON.parse(localStorage.getItem("cart"))
  : {
      cartItems: [],
      shippingAddress: {},
    };

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const foundItem = state.cartItems.find((i) => i.id === item.id);

      if (foundItem) {
        // Update the existing item
        state.cartItems = state.cartItems.map((i) =>
          i.id === foundItem.id ? item : i
        );
      } else {
        // Add new item
        state.cartItems.push(item);
      }

      localStorage.setItem("cart", JSON.stringify(state));
    },

    removeCartItem: (state, action) => {
      const id = action.payload;
      state.cartItems = state.cartItems.filter((item) => item.id !== id);

      localStorage.setItem("cart", JSON.stringify(state));
    },

    clearCart: (state) => {
      state.cartItems = [];
      localStorage.removeItem("cart");
    },
  },
});

export const { addToCart, removeCartItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
