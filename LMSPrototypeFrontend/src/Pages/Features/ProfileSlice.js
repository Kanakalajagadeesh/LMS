import { createSlice } from "@reduxjs/toolkit";
import { ProfileThunk, ProfileUpdateThunk } from "./ProfileAsyncThunk";

const initialState = {
  profile: null,
  isLoading: false,
  isSuccess: false,
  isError: false,
  message: "",
};

const ProfileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    changeProfileData : (state, action) => {
        console.log(action.payload)
        if(state.profile.email !== action.payload.email){
            action.payload.isEmailVerified = false
        }
        state.profile = action.payload
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(ProfileThunk.pending, (state) => {
        console.log("pending profile fetch...");
        state.isLoading = true;
        state.isSuccess = false;
        state.isError = false;
        state.message = "";
      })
      .addCase(ProfileThunk.fulfilled, (state, action) => {
        console.log("fulfilled profile fetch...");
        state.isLoading = false;
        state.isSuccess = true;
        state.profile = action.payload?.body || action.payload;
      })
      .addCase(ProfileThunk.rejected, (state, action) => {
        console.log("rejected profile fetch...");
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload || "Something went wrong";
        console.log(state)
      })
      .addCase(ProfileUpdateThunk.pending, (state) => {
        console.log("pending profile update...");
        state.isLoading = true;
        state.isSuccess = false;
        state.isError = false;
        state.message = "";
      })
      .addCase(ProfileUpdateThunk.fulfilled, (state, action) => {
        console.log("fulfilled profile update...");
        state.isLoading = false;
        state.isSuccess = true;
        state.profile = action.payload?.body || action.payload;
      })
      .addCase(ProfileUpdateThunk.rejected, (state, action) => {
        console.log("rejected profile update...");
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload || "Something went wrong";
      });
  },
});

export default ProfileSlice.reducer;

export const {changeProfileData} = ProfileSlice.actions;