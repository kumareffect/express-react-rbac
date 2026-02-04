import { useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addFacultyProfile } from "./redux/slices/userSlice";

const FacultyForm = () => {
  const { userId } = useParams();

  const dispatch = useDispatch();

  const [data, setData] = useState({
    mobileNo: "",
    dob: "",
    userId: userId,
  });

  const validate = (event) => {
    event.preventDefault();
    dispatch(addFacultyProfile(data));
  };

  const onChange = (event) => {
    setData((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };

  return (
    <>
      <form onSubmit={validate}>
        <input
          type="text"
          value={data.mobileNo}
          name="mobileNo"
          onChange={onChange}
          placeholder="mobile No"
        />
        <br />
        <input
          type="date"
          value={data.dob}
          name="dob"
          onChange={onChange}
          placeholder="date of birth"
        />
        <br />
        <input type="submit" value="submit" />
      </form>
    </>
  );
};

export default FacultyForm;
