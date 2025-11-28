import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { login, logout, register } from "./AuthAsyncThunk";
import { saveToken, getToken, clearAllTokens } from "../IndexDB/TokenDB";

// 🔹 Load tokens + user on app startup
export const loadTokens = createAsyncThunk("auth/loadTokens", async () => {
  const accessToken = await getToken("accessToken");
  const refreshToken = await getToken("refreshToken");
  const userData = await getToken("user");
  const parsedUser = userData ? JSON.parse(userData) : null;

  return { accessToken, refreshToken, user: parsedUser };
});

const initialState = {
  user: null,
  role: null,
  roles: [],
  accessToken: null,
  refreshToken: null,
  isLoading: false,
  isSuccess: false,
  isError: false,
  isAuthenticated: false,
  message: "",
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      const payload = action?.payload || {};
      const { user, roles } = action.payload;
      console.log(roles)
      state.user = user;
      // state.role = role;
      const role = roles[0]?.replace("ROLE_", "").toLowerCase();
      state.role = role;
      console.log(role)
      state.roles = roles;
      state.isAuthenticated = true;
      // // ✅ Save only if valid user data is available
      // if (user && role) {
      //   const userData = { email: user, role, roles };
      //   saveToken("user", JSON.stringify(userData));
      // }
    },

    logoutUser: (state) => {
      state.user = null;
      state.role = null;
      state.roles = [];
      state.accessToken = null;
      state.refreshToken = null;
      state.isAuthenticated = false;
      clearAllTokens();
    },

    resetState: (state) => {
      state.isLoading = false;
      state.isSuccess = false;
      state.isError = false;
      state.message = "";
    },
  },

  extraReducers: (builder) => {
    builder
      // 🔹 REGISTER
      .addCase(register.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(register.fulfilled, (state) => {
        state.isLoading = false;
        state.isSuccess = true;
      })
      .addCase(register.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })

      // 🔹 LOGIN
      .addCase(login.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(login.fulfilled, (state, action) => {
        const { body } = action.payload;
        
        const { email, token, roles, refreshToken } = body?.body || body;


        const roleName =
          roles?.length > 0 ? roles[0].replace("ROLE_", "").toLowerCase() : null;

        state.isLoading = false;
        state.isSuccess = true;
        state.user = email;
        state.role = roleName;
        state.roles = roles || [];
        state.accessToken = token;
        state.refreshToken = refreshToken;
        state.isAuthenticated = true;

        // ✅ Save to IndexedDB
        // saveToken("accessToken", token);
        // saveToken("refreshToken", refreshToken);
        // saveToken(
        //   "user",
        //   JSON.stringify({ email, role: roleName, roles })
        // );
      })
      .addCase(login.rejected, (state, action) => {
        console.log(action.payload)
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        state.isAuthenticated = false;
        console.log(state.isLoading, state.isError, state.message, state.isAuthenticated)
      })

      // 🔹 LOAD TOKENS
      .addCase(loadTokens.fulfilled, (state, action) => {
        const { accessToken, refreshToken, user } = action.payload;
        state.accessToken = accessToken || null;
        state.refreshToken = refreshToken || null;
        if (user) {
          state.user = user.email;
          state.role = user.role;
          state.roles = user.roles;
          state.isAuthenticated = true;
        }
      })

      // 🔹 LOGOUT
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
        state.role = null;
        state.roles = [];
        state.accessToken = null;
        state.refreshToken = null;
        state.isAuthenticated = false;
        clearAllTokens();
      });
  },
});

export const { setCredentials, logoutUser, resetState } = authSlice.actions;
export default authSlice.reducer;
