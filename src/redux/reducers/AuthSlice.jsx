import { createSlice } from '@reduxjs/toolkit';

const initialAuth = {
  users: [],
  currentUser: null,
  isLoggedIn: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState: initialAuth,
  reducers: {
    registerUser: (state, action) => {
      const exists = state.users.find((user) => user.email === action.payload.email);
      if (!exists) {
        state.users.push(action.payload);
      }
    },
    loginUser: (state, action) => {
      const matchedUser = state.users.find(
        (user) => user.email === action.payload.email && user.password === action.payload.password,
      );

      if (matchedUser) {
        state.currentUser = {
          name: matchedUser.name,
          email: matchedUser.email,
        };
        state.isLoggedIn = true;
      }
    },
    logoutUser: (state) => {
      state.currentUser = null;
      state.isLoggedIn = false;
    },
  },
});

export const { registerUser, loginUser, logoutUser } = authSlice.actions;
export default authSlice.reducer;