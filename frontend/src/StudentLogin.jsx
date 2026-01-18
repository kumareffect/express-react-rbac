import { useState } from "react";

const StudentLogin = () => {
  const [data, setData] = useState({
    email: "",
    password: "",
  });
  const validate = (event) => {
    event.preventDefault();
    console.log(JSON.stringify(data));
    api();
  };

  const api = async () => {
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

  const onChange = (event) => {
    setData((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };

  return (
    <>
      {" "}
      <h1 style={{ textAlign: "center" }}>Student Login</h1>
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

export default StudentLogin;
