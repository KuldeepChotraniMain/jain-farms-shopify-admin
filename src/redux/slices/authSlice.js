import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import authApi from "../../api/authApi";

const persistedUser = (() => {
  try {
    return JSON.parse(localStorage.getItem("sp_user")) || null;
  } catch {
    return null;
  }
})();

const initialState = {
  user: persistedUser,
  accessToken: localStorage.getItem("sp_access_token") || null,
  status: "idle", // idle | loading | succeeded | failed
  error: null,
};

export const login = createAsyncThunk(
  "auth/login",
  async (credentials, { rejectWithValue }) => {
    try {
      const res = await authApi.login(credentials);
      return res; // { user, accessToken, refreshToken }
    } catch (err) {
      return rejectWithValue(err.message || "Login failed.");
    }
  }
);

export const logout = createAsyncThunk("auth/logout", async () => {
  try {
    await authApi.logout();
  } catch {
    // ignore network errors on logout, clear client state regardless
  }
  return true;
});

export const fetchCurrentUser = createAsyncThunk(
  "auth/fetchCurrentUser",
  async (_, { rejectWithValue }) => {
    try {
      const res = await authApi.me();
      return res.user;
    } catch (err) {
      return rejectWithValue(err.message || "Not authenticated.");
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearAuthError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
        localStorage.setItem("sp_access_token", action.payload.accessToken);
        localStorage.setItem("sp_refresh_token", action.payload.refreshToken);
        localStorage.setItem("sp_user", JSON.stringify(action.payload.user));
      })
      .addCase(login.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Login failed.";
      })
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
        state.accessToken = null;
        state.status = "idle";
        localStorage.removeItem("sp_access_token");
        localStorage.removeItem("sp_refresh_token");
        localStorage.removeItem("sp_user");
      })
      .addCase(fetchCurrentUser.fulfilled, (state, action) => {
        state.user = action.payload;
        localStorage.setItem("sp_user", JSON.stringify(action.payload));
      })
      .addCase(fetchCurrentUser.rejected, (state) => {
        state.user = null;
        state.accessToken = null;
        localStorage.removeItem("sp_access_token");
        localStorage.removeItem("sp_user");
      });
  },
});

export const { clearAuthError } = authSlice.actions;
export const selectIsAuthenticated = (state) => Boolean(state.auth.accessToken);
export default authSlice.reducer;
