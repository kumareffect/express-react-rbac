import { useState } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "./redux/slices/superAdminSlice";

const CreateSuperAdmin = () => {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    date_of_birth: "",
    mobile_no: "",
    profile_photo: "",
  });

  const dispatch = useDispatch();

  /*   const api = async () => {
    const res = await fetch("http://localhost:2000/api/super-admin-register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    const resp = await res.json();
    console.log(resp);
  }; */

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
      <h1>Super Admin Form</h1>
      <form onSubmit={validate}>
        <fieldset style={{ textAlign: "center" }}>
          <legend>Super Admin Form</legend>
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
          <label htmlFor="date_of_birth">Date of Birth: </label>
          <input
            type="date"
            id="date_of_birth"
            placeholder="Password"
            name="date_of_birth"
            value={data.date_of_birth}
            onChange={onChange}
          />
          <br />
          <label htmlFor="mobile_no">mobile_no No: </label>
          <input
            type="tel"
            maxLength={15}
            id="mobile_no"
            name="mobile_no"
            value={data.mobile_no}
            onChange={onChange}
          />
          <br />
          <label htmlFor="profile">Profile Pic: </label>
          <input
            type="file"
            id="profile"
            name="profile_photo"
            value={data.profile_photo}
            onChange={onChange}
          />
          <br />
          <input style={{ cursor: "pointer" }} type="submit" value="Submit" />
        </fieldset>
      </form>
    </>
  );
};

export default CreateSuperAdmin;
