import { Routes, Route } from "react-router-dom";
import CreateSuperAdmin from "./CreateSuperAdmin";
import { useNavigate } from "react-router-dom";
import AdminLogin from "./AdminLogin";
import FacultyLogin from "./FacultyLogin";
import StudentLogin from "./StudentLogin";
import { Provider } from "react-redux";
import store from "./redux/store";
import Profile from "./Profile";

const App = () => {
  const navigate = useNavigate();

  const studentLogin = () => {
    navigate("/student-login");
  };

  const facultyLogin = () => {
    navigate("/faculty-login");
  };

  const adminLogin = () => {
    navigate("/admin-login");
  };

  const superAdmin = () => {
    navigate("/create-super-admin");
  };

  return (
    <>
      <Provider store={store}>
        <Routes>
          <Route
            path="/create-super-admin"
            element={<CreateSuperAdmin />}
          ></Route>
          <Route path="/admin-login" element={<AdminLogin />}></Route>
          <Route path="/faculty-login" element={<FacultyLogin />}></Route>
          <Route path="/student-login" element={<StudentLogin />}></Route>
          <Route path="/profile" element={<Profile />}></Route>
        </Routes>
      </Provider>
      <br />
      <input type="button" value="Student" onClick={studentLogin} />
      <input type="button" value="Faculty" onClick={facultyLogin} />
      <input type="button" value="Admin" onClick={adminLogin} /> <br />
      <input
        style={{
          backgroundImage: "linear-gradient(to bottom left, red, blue)",
          color: "white",
          padding: "9px 15px",
          marginTop: "20px",
          cursor: "pointer",
          borderRadius: "0 25px 0 25px",
        }}
        type="button"
        value="Regsiter Super Admin"
        onClick={superAdmin}
      />
    </>
  );
};

export default App;
