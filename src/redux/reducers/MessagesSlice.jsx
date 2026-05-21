import { createSlice } from '@reduxjs/toolkit';
const initialMessages = {
  TopMessage: { message: 'Welcome to our store!', open: true },
  ToggleMessage: { message: '', open: false },
};
const messagesSlice = createSlice({
  name: 'messages',
  initialState: initialMessages,
  reducers: {
    topMessage: (state, action) => {
      if (!state.TopMessage) state.TopMessage = { message: '', open: false };
      state.TopMessage.message = action.payload;
      state.TopMessage.open = true;
    },
    setTopMessageOpen: (state, action) => {
      if (!state.TopMessage) state.TopMessage = { message: '', open: false };
      state.TopMessage.open = action.payload;
    },
    toggleMessage: (state, action) => {
      if (!state.ToggleMessage) state.ToggleMessage = { message: '', open: false };
      if (typeof action.payload === 'string') {
        state.ToggleMessage.open = true;
        state.ToggleMessage.message = action.payload;
      } else {
        state.ToggleMessage.open = action.payload;
      }
    },
  },
});
export const { topMessage, setTopMessageOpen, toggleMessage } = messagesSlice.actions;
export default messagesSlice.reducer;
