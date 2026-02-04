import { useState } from "react";
import { addStudentProfile } from "./redux/slices/userSlice.js";
import { useDispatch } from "react-redux";
import { useParams } from "react-router-dom";

const StudentForm = () => {
  const { userId } = useParams();

  const dispatch = useDispatch();
  const [data, setData] = useState({
    address: "",
    fatherName: "",
    motherName: "",
    academics: "",
    userId: userId,
  });

  const onChange = (event) => {
    setData((prev) => ({ ...prev, [event.target.name]: event.target.value })); //key value pairs in bracket
  };

  const submitForm = (event) => {
    event.preventDefault();
    dispatch(addStudentProfile(data));
  };

  return (
    <>
      <form onSubmit={submitForm}>
        <input
          type="text"
          name="address"
          placeholder="Address"
          value={data.address}
          onChange={onChange}
        />
        <br />
        <input
          type="text"
          name="fatherName"
          placeholder="Father Name"
          valueu={data.fatherName}
          onChange={onChange}
        />
        <br />
        <input
          type="text"
          name="motherName"
          placeholder="Mother Name"
          value={data.motherName}
          onChange={onChange}
        />
        <br />
        <input
          type="text"
          name="academics"
          placeholder="Academics"
          value={data.academics}
          onChange={onChange}
        />

        <br />
        <input type="submit" value="Submit" />
      </form>
    </>
  );
};

export default StudentForm;
