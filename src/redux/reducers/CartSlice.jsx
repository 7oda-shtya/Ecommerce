import { createSlice, current } from '@reduxjs/toolkit';
const initialCart = {
  items: [],
  confirmPopup: null,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState: initialCart,
  reducers: {
    toggleCart: (state, action) => {
      const existingItem = state.items.find(item => item.id === action.payload.id);
      if (existingItem) {
        state.confirmPopup = action.payload.id;
      } else {
        state.items.push(action.payload);
        console.log(current(state.items));
      }
    },
    toggleConfirmPopup: (state, action) => {
      if (action.payload) {
        state.items = state.items.filter(item => item.id !== action.payload.id);
        state.confirmPopup = null;
      } else {
        state.confirmPopup = null;
      }
    },
  },
});
export const { toggleCart, toggleConfirmPopup } = cartSlice.actions;
export default cartSlice.reducer;
