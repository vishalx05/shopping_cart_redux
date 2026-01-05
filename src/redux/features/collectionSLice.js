import { createSlice } from "@reduxjs/toolkit";

const collectionSlice = createSlice({
  name: "collection",
  initialState: {
    items: JSON.parse(localStorage.getItem("collection")) || []
  },
  reducers: {
    addToCollection: (state, action) => {
      const alreadyExist = state.items.find(
        item => item.id === action.payload.id
      );

      if (alreadyExist) {
        state.items = state.items.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }

      localStorage.setItem("collection", JSON.stringify(state.items));
    },

    removeCollection: (state, action) => {
      state.items = state.items.filter(
        item => item.id !== action.payload.id
      );
      localStorage.setItem("collection", JSON.stringify(state.items));
    },

    clearCollection: (state) => {
      state.items = [];
      localStorage.removeItem("collection");
    },

    incrementQty: (state, action) => {
      state.items = state.items.map(item =>
        item.id === action.payload.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      localStorage.setItem("collection", JSON.stringify(state.items));
    },

    decrementQty: (state, action) => {
      state.items = state.items.map(item =>
        item.id === action.payload.id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      );
      localStorage.setItem("collection", JSON.stringify(state.items));
    }
  }
});

export const {
  addToCollection,
  removeCollection,
  clearCollection,
  incrementQty,
  decrementQty
} = collectionSlice.actions;

export default collectionSlice.reducer;
