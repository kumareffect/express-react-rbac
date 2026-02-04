import { useState } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "./redux/slices/userSlice";

const UserRegisterForm = () => {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
  });

  const dispatch = useDispatch();

  const validate = (event) => {
    event.preventDefault();
    dispatch(addUser(data));
  };

  const onChange = (event) => {
    setData((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };

  return (
    <>
      <h1>User Form</h1>
      <form onSubmit={validate}>
        <fieldset style={{ textAlign: "center" }}>
          <legend>User Form</legend>
          <label htmlFor="name">name:</label>
          <input
            type="text"
            id="name"
            placeholder="name"
            name="name"
            value={data.name}
            onChange={onChange}
          />
          <br />
          <label htmlFor="email">Email: </label>
          <input
            type="email"
            id="email"
            placeholder="Email"
            name="email"
            value={data.email}
            onChange={onChange}
          />
          <br />
          <label htmlFor="password">Password: </label>
          <input
            type="password"
            id="password"
            placeholder="Password"
            name="password"
            value={data.password}
            onChange={onChange}
          />
          <br />
          <select name="role" onChange={onChange}>
            <option value="">Select Role</option>
            <option value="admin">Admin</option>
            <option value="user">User</option>
            <option value="hod">HOD</option>
            <option value="faculty">Faculty</option>
            <option value="student">Student</option>
          </select>
          <input style={{ cursor: "pointer" }} type="submit" value="Submit" />
        </fieldset>
      </form>
    </>
  );
};

export default UserRegisterForm;
