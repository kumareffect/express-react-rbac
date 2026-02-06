import { useDispatch } from "react-redux";
import { Route, Routes } from "react-router-dom";
import LoginButton from "./LoginButton";
import { setToken } from "./redux/slices/userSlice";
import StudentForm from "./StudentForm";
import AdminTable from "./tables/AdminTable";
import FacultyTable from "./tables/FacultyTable";
import StudentTable from "./tables/StudentTable";
import UserLoginForm from "./UserLoginForm";
import UserProfile from "./UserProfile";
import UserRegisterForm from "./UserRegisterForm";
import AdminForm from "./AdminForm";
import FacultyForm from "./FacultyForm";
import UserStudentForm from "./UserStudentForm";

import { useEffect } from "react";

import "./App.css";

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      dispatch(setToken(token));
    }
  }, [dispatch]);

  return (
    <>
      <Routes>
        <Route path="/" element={<LoginButton />}></Route>
        <Route path="/user-login" element={<UserLoginForm />}></Route>
        <Route path="/register-user" element={<UserRegisterForm />}></Route>
        <Route path="/user-profile" element={<UserProfile />}></Route>
        <Route path="/student-form/:userId" element={<StudentForm />}></Route>
        <Route path="/student-table" element={<StudentTable />}></Route>
        <Route path="/admin-table" element={<AdminTable />}></Route>
        <Route path="/faculty-table" element={<FacultyTable />}></Route>
        <Route path="/admin-form/:userId" element={<AdminForm />}></Route>
        <Route path="/faculty-form/:userId" element={<FacultyForm />}></Route>
        <Route
          path="/edit-user-student/:userId"
          element={<UserStudentForm />}
        ></Route>
      </Routes>
      <br />
    </>
  );
};

export default App;
