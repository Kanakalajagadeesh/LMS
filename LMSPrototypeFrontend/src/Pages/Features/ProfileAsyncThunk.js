import { createAsyncThunk } from "@reduxjs/toolkit";
import { profile, updateProfile } from '../../App/ApiServices';
import { getToken } from '../../IndexDB/TokenDB';

export const ProfileThunk = createAsyncThunk(
  "profile/fetch",
  async (role, { rejectWithValue }) => {
    try {
      console.log("ProfileThunk called with role:", role);
      if (!role) {
        throw new Error("User role is missing");
      }

      console.log(role)
      // Get the user and token from IndexedDB
      const token = await getToken("accessToken");
      console.log("Fetched token from IndexedDB:", token);

      if (!token) {
        throw new Error("User not authenticated");
      }

      // Call your Profile API function (ProfileApiService)
      const response = await profile(role, token);

      console.log("Profile API response:", response);
      return response; // or response.body, depending on your backend structure
    } catch (error) {
      console.error("Error in ProfileThunk:", error);
      return rejectWithValue(error.message || "Failed to fetch profile");
    }
  }
);

export const ProfileUpdateThunk = createAsyncThunk(
  "profile/update",
  async (profileData, { rejectWithValue }) => {
    try {
      console.log("ProfileUpdateThunk called with data:", profileData);
      if (!profileData) {
        throw new Error("Profile data is missing");
      }

      // Get the user and token from IndexedDB
      const token = await getToken("accessToken");

      if (!token) {
        throw new Error("User not authenticated");
      }

      console.log(user.role);
      console.log(profileData);
      // Call your Profile API function (ProfileApiService)
      const response = await updateProfile(user.role,profileData);

      console.log("Profile API response:", response);
      return response; // or response.body, depending on your backend structure
    } catch (error) {
      console.error("Error in ProfileUpdateThunk:", error);
      return rejectWithValue(error.message || "Failed to fetch profile");
    }
  }
);