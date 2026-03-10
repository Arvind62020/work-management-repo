import { createSlice, nanoid } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    users: [
      {
        id: nanoid(),
        name: "Default Admin",
        email: "admin@local.test",
        password: "admin123",
        role: "admin",
      },
    ],
    currentUserId: null,
  },
  reducers: {
    registerUser: {
      reducer: (state, action) => {
        const email = action.payload.email;
        const exists = state.users.some((user) => user.email === email);
        if (exists) return;
        state.users.push(action.payload);
      },
      prepare: ({ name, email, password, role }) => ({
        payload: {
          id: nanoid(),
          name: name.trim(),
          email: email.trim().toLowerCase(),
          password: password.trim(),
          role,
        },
      }),
    },
    loginUser: (state, action) => {
      const { email, password, role } = action.payload;
      const normalizedEmail = email.trim().toLowerCase();
      const user = state.users.find(
        (item) =>
          item.email === normalizedEmail &&
          item.password === password &&
          item.role === role
      );
      state.currentUserId = user ? user.id : null;
    },
    logoutUser: (state) => {
      state.currentUserId = null;
    },
  },
});

export const { registerUser, loginUser, logoutUser } = authSlice.actions;
export default authSlice.reducer;
