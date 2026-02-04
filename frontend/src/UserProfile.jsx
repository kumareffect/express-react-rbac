import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserProfile } from "./redux/slices/userSlice";
import { useNavigate } from "react-router-dom";
import "./App.css";

const UserProfile = () => {
  const user = useSelector((state) => state.user.authUser);

  const dispatch = useDispatch();

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      dispatch(fetchUserProfile(token));
    }
  }, [dispatch]);

  if (!user) return <h1>Loading Users...</h1>;

  const userRegisterForm = () => {
    navigate("/register-user");
  };

  const studentProfile = () => {
    navigate("/student-table");
  };

  const adminProfile = () => {
    navigate("/admin-table");
  };

  const facultyProfile = () => {
    navigate("/faculty-table");
  };
  return (
    <>
      <h1>Welcom Admin</h1>
      <h3>Id: {user.id}</h3>
      <h3>Iat: {user.iat}</h3>
      <h3>Exp: {user.exp}</h3>
      <h3>Role: {user.role}</h3>
      <br />
      <input
        type="button"
        className="button"
        value="User Register Form"
        onClick={userRegisterForm}
      />
      <input
        type="button"
        className="button"
        value="Student Profile"
        onClick={studentProfile}
      />
      <input
        type="button"
        className="button"
        value="admin Profile"
        onClick={adminProfile}
      />
      <input
        type="button"
        className="button"
        value="faculty Profile"
        onClick={facultyProfile}
      />
    </>
  );
};

export default UserProfile;
