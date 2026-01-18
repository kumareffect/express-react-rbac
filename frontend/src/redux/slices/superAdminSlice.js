import axios from "axios";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const api = "http://localhost:2000/api/super-admin-register";

export const addUser = createAsyncThunk("user/addUser", async (data) => {
  const res = await axios.post(api, data);
  return res.data;
});

const userSlice = createSlice({
  name: "user",
  initialState: {
    user: [],
  },
  extraReducers: (builder) => {
    builder.addCase(addUser.fulfilled, (state, action) => {
      state.user.push(action.payload);
    });
  },
});

export default userSlice.reducer;
