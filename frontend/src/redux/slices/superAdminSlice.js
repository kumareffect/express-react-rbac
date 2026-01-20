import axios from "axios";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API_REGISTER = "http://localhost:2000/api/user/register";
const API_LOGIN = "http://localhost:2000/api/user/login";
const API_PROFILE = "http://localhost:2000/api/user/profile";

export const loginUser = createAsyncThunk("user/loginUser", async (data) => {
  const res = await axios.post(API_LOGIN, data);
  return res.data;
});

export const fetchUserProfile = createAsyncThunk(
  "user/fetchUserProfile",
  async (token) => {
    const res = await axios.get(API_PROFILE, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res.data;
  },
);

export const addUser = createAsyncThunk("user/addUser", async (data) => {
  const res = await axios.post(API_REGISTER, data);
  return res.data;
});

const userSlice = createSlice({
  name: "user",
  initialState: {
    user: null,
  },
  extraReducers: (builder) => {
    builder.addCase(addUser.fulfilled, (state, action) => {
      state.user = action.payload;
    });

    builder.addCase(loginUser.fulfilled, (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
    });

    builder.addCase(fetchUserProfile.fulfilled, (state, action) => {
      state.user = action.payload;
    });
  },
});

export default userSlice.reducer;
