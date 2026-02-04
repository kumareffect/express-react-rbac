import { useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addAdminProfile } from "./redux/slices/userSlice";

const AdminForm = () => {
  const { userId } = useParams();

  const dispatch = useDispatch();

  const [data, setData] = useState({
    mobileNo: "",
    userId: userId,
  });

  const validate = (event) => {
    event.preventDefault();
    dispatch(addAdminProfile(data));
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
          onChange={onChange}
          name="mobileNo"
          placeholder="Mobile No"
        />
        <input type="submit" value="Submit" />
      </form>
    </>
  );
};

export default AdminForm;
