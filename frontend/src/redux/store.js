import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./slices/superAdminSlice";

const store = configureStore({
  reducer: {
    user: userReducer,
  },
});

export default store;
