import { useState } from "react";
import { useDispatch } from "react-redux";
import { loginUser } from "./redux/slices/userSlice";
import { useNavigate } from "react-router-dom";

const UserLoginForm = () => {
  const dispatch = useDispatch();

  const navigate = useNavigate();

  /*   const api = async () => {
    const res = await fetch("http://localhost:2000/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const resp = await res.json();
    console.log(resp.token);
  };
 */

  const [data, setData] = useState({
    email: "",
    password: "",
  });
  const validate = async (event) => {
    event.preventDefault();
    const result = await dispatch(
      loginUser({ email: data.email, password: data.password }),
    );

    const token = result.payload?.token;

    if (token) {
      localStorage.setItem("token", token);
      navigate("/user-profile");
    }
  };

  const onChange = (event) => {
    setData((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };

  return (
    <>
      <h1 style={{ textAlign: "center" }}>Admin Login</h1>
      <form onSubmit={validate}>
        <input
          type="email"
          name="email"
          value={data.email}
          onChange={onChange}
          placeholder="Your email id"
        />
        <br />
        <input
          type="password"
          name="password"
          value={data.password}
          onChange={onChange}
          placeholder="Your password"
        />
        <br />
        <input style={{ cursor: "pointer" }} type="submit" value="Submit" />
      </form>
    </>
  );
};

export default UserLoginForm;
