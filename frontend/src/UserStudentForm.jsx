import UserFormInput from "./components/UserFormInput";
import { useParams } from "react-router-dom";
import { useState } from "react";

const UserStudentForm = () => {
  const { userId } = useParams();

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    userId: userId,
  });

  const validate = (event) => {
    event.preventDefault();
    console.log(data);
  };

  const onChange = (event) => {
    setData((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  return (
    <>
      <form onSubmit={validate}>
        <UserFormInput data={data} onChange={onChange} />
        <input type="submit" value="Submit" />
      </form>
    </>
  );
};

export default UserStudentForm;
