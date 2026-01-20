import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserProfile } from "./redux/slices/superAdminSlice";

const Profile = () => {
  const user = useSelector((state) => state.user.user);

  const dispatch = useDispatch();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      dispatch(fetchUserProfile(token));
    }
  }, [dispatch]);

  if (!user) return <h1>Loading Users...</h1>;

  return (
    <>
      <h1>Welcom Admin</h1>
      <h3>Id: {user.id}</h3>
      <h3>Iat: {user.iat}</h3>
      <h3>Exp: {user.exp}</h3>
      <h3>Password: {user.role}</h3>
    </>
  );
};

export default Profile;
