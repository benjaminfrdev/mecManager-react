import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../api/axios";

export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async ({ username, password, userType }, { rejectWithValue }) => {
    try {
      // Set role based on userType: "doctor" -> "DOCTOR", otherwise "ADMIN"
      const role = userType === "doctor" ? "DOCTOR" : "ADMIN";

      const response = await api.post("/auth/register", {
        username,
        fullName: username,
        password,
        role: role,
      });
      // Handle nested response structure
      const { accessToken, user } = response.data.data;
      console.log("🔍 Register - Storing user:", user);
      console.log("🔍 Register - User ID:", user?.id);
      localStorage.setItem("registerToken", accessToken);
      localStorage.setItem("user", JSON.stringify(user));
      return { registerToken: accessToken, user };
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ username, password }, { rejectWithValue }) => {
    try {
      const response = await api.post("/auth/login", { username, password });
      // Extract data from nested response structure
      const { accessToken, user } = response.data.data;
      localStorage.setItem("token", accessToken);
      localStorage.setItem("user", JSON.stringify(user));
      return { token: accessToken, user };
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// Check for existing token and user on initialization
const token = localStorage.getItem("token");
const registerToken = localStorage.getItem("registerToken");
const storedUser = localStorage.getItem("user");
let user = null;
if (storedUser) {
  try {
    user = JSON.parse(storedUser);
    console.log("🔍 Initial state - Loaded user from localStorage:", user);
    console.log("🔍 Initial state - User ID:", user?.id);
  } catch (e) {
    console.error("Failed to parse stored user:", e);
  }
}

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: user,
    token: token || null,
    registerToken: registerToken || null,
    loading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.registerToken = null;
      localStorage.removeItem("token");
      localStorage.removeItem("registerToken");
      localStorage.removeItem("user");
    },
  },
  extraReducers: (builder) => {
    // Register
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.registerToken = action.payload.registerToken;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Login
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
