import api from "../../api/axios";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API_REGISTER = "http://localhost:2000/api/user/register";
const API_LOGIN = "http://localhost:2000/api/user/login";
const API_PROFILE = "http://localhost:2000/api/user/profile";
const API_STUDENT_PROFILE = "http://localhost:2000/api/student/profile";
const API_ADMIN_PROFILE = "http://localhost:2000/api/admin/profile";
const API_FACULTY_PROFILE = "http://localhost:2000/api/faculty/profile";

export const loginUser = createAsyncThunk("user/loginUser", async (data) => {
  const res = await api.post(API_LOGIN, data);
  return res.data;
});

export const fetchUserProfile = createAsyncThunk(
  "user/fetchUserProfile",
  async (token) => {
    const res = await api.get(API_PROFILE, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res.data;
  },
);

export const addStudentProfile = createAsyncThunk(
  "user/addStudentProfile",
  async (data) => {
    // const token = getState().user.token;   now token coming from api interceptor
    const res = await api.post(API_STUDENT_PROFILE, data);
    return res.data;
  },
);

/* export const fetchStudentProfile = createAsyncThunk(
  "user/fetchStudentProfile",
  async (_, { getState }) => {
    const res = await api.get(API_STUDENT_PROFILE, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res.data;
  },
); */

export const fetchStudentProfile = createAsyncThunk(
  "user/fetchStudentProfile",
  async () => {
    const res = await api.get(API_STUDENT_PROFILE);
    return res.data;
  },
);

export const addAdminProfile = createAsyncThunk(
  "user/addAdminProfile",
  async (data) => {
    const res = await api.post(API_ADMIN_PROFILE, data);
    return res.data;
  },
);

export const fetchAdminProfile = createAsyncThunk(
  "user/fetchAdminProfile",
  async () => {
    const res = await api.get(API_ADMIN_PROFILE);
    return res.data;
  },
);

export const addFacultyProfile = createAsyncThunk(
  "user/addFacultyProfile",
  async (data) => {
    const res = await api.post(API_FACULTY_PROFILE, data);
    return res.data;
  },
);

export const fetchFacultyProfile = createAsyncThunk(
  "user/fetchFacultyProfile",
  async () => {
    const res = await api.get(API_FACULTY_PROFILE);
    return res.data;
  },
);

export const addUser = createAsyncThunk(
  "user/addUser",
  async (data, { getState }) => {
    const token = getState().user.token;
    const res = await api.post(API_REGISTER, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res.data;
  },
);

const userSlice = createSlice({
  name: "user",
  initialState: {
    // user: null, // will be pain later
    authUser: null,
    profile: null,
    token: null,
  },
  reducers: {
    setToken: (state, action) => {
      state.token = action.payload;
    },
    logout: (state) => {
      state.authUser = null;
      state.adminProfile = null;
      state.studentProfile = null;
      state.facultyProfile = null;
      state.profile = null;
      state.token = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(addUser.fulfilled, (state, action) => {});

    builder.addCase(loginUser.fulfilled, (state, action) => {
      state.authUser = action.payload.user;
      state.token = action.payload.token;
    });

    builder.addCase(fetchUserProfile.fulfilled, (state, action) => {
      state.authUser = action.payload;
    });

    builder.addCase(fetchStudentProfile.fulfilled, (state, action) => {
      state.studentProfile = action.payload.student;
    });

    builder.addCase(fetchAdminProfile.fulfilled, (state, action) => {
      state.adminProfile = action.payload.admin;
    });

    builder.addCase(fetchFacultyProfile.fulfilled, (state, action) => {
      state.facultyProfile = action.payload.faculty;
    });

    builder.addCase(addStudentProfile.fulfilled, (state, action) => {});

    builder.addCase(addAdminProfile.fulfilled, (state, action) => {});

    builder.addCase(addFacultyProfile.fulfilled, (state, action) => {});
  },
});

export const { setToken, logout } = userSlice.actions;

export default userSlice.reducer;
