import { createAsyncThunk } from "@reduxjs/toolkit";
import authService from "../App/ApiServices";
import { saveToken, getToken, deleteToken, clearAllTokens } from '../IndexDB/TokenDB'

// 🔹 Register user
export const register = createAsyncThunk('auth/register', async (user, thunkAPI) => {
  try {
    const response = await authService.register(user);
    console.log(response)
    // If backend returns tokens
    const { accessToken, refreshToken } = response;
    if (accessToken) await saveToken('accessToken', accessToken);
    if (refreshToken) await saveToken('refreshToken', refreshToken);

    return response;
  } catch (error) {
    const message =
      (error.response && error.response.data && error.response.data.message) ||
      error.message ||
      error.toString();
    return thunkAPI.rejectWithValue(message);
  }
});

// 🔹 Login user
export const login = createAsyncThunk('auth/login', async (user, thunkAPI) => {
  try {
    const response = await authService.login(user);

    console.log(response);
    // Expecting tokens from backend
    const { accessToken, refreshToken } = response;
    if (accessToken) await saveToken('accessToken', accessToken);
    if (refreshToken) await saveToken('refreshToken', refreshToken);
    
    return response;
  } catch (error) {
    const message =
      (error.response && error.response.data && error.response.data.message) ||
      error.message ||
      error.toString();
    return thunkAPI.rejectWithValue(message);
  }
});

// 🔹 Load stored tokens (used on app start)
export const loadTokens = createAsyncThunk('auth/loadTokens', async () => {
  const accessToken = await getToken('accessToken');
  const refreshToken = await getToken('refreshToken');
  return { accessToken, refreshToken };
});

// 🔹 Logout user
export const logout = createAsyncThunk('auth/logout', async () => {
  // Clear from backend if needed
  await authService.logout();

  // Clear all tokens locally
  await clearAllTokens();
});


/* import { createAsyncThunk } from "@reduxjs/toolkit";
import authService from "../App/ApiServices";

// Register user
export const register = createAsyncThunk('auth/register', async (user, thunkAPI) => {
  try {
    return await authService.register(user);
  } catch (error) {
    const message =
      (error.response && error.response.data && error.response.data.message) ||
      error.message ||
      error.toString();
    return thunkAPI.rejectWithValue(message);
  }
});

// Login user
export const login = createAsyncThunk('auth/login', async (user, thunkAPI) => {
  try {
    return await authService.login(user);
  } catch (error) {
    const message =
      (error.response && error.response.data && error.response.data.message) ||
      error.message ||
      error.toString();
    return thunkAPI.rejectWithValue(message);
  }
});

// Logout user
export const logout = createAsyncThunk('auth/logout', async () => {
  authService.logout();
});
 */