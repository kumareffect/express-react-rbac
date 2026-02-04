import { useSelector } from "react-redux";
import "./Table.css";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchFacultyProfile } from "../redux/slices/userSlice";
import { useNavigate } from "react-router-dom";

const FacultyTable = () => {
  const faculty = useSelector((state) => state.user.facultyProfile);
  const dispatch = useDispatch();

  const navigate = useNavigate();

  useEffect(() => {
    dispatch(fetchFacultyProfile());
  }, [dispatch]);

  const showFullHeader = faculty?.some((user) => user.mobile_no !== null);

  return (
    <>
      <table>
        <tbody>
          {showFullHeader ? (
            <tr>
              <th>Id</th>
              <th>Name</th>
              <th>Email</th>
              <th>Mobile No.</th>
              <th>Date Of Birth</th>
              <th>Edit/Delete</th>
            </tr>
          ) : (
            <tr>
              <th>Id</th>
              <th>Name</th>
              <th>Email</th>
              <th>Add</th>
            </tr>
          )}

          {!faculty ? (
            <tr>
              <td colSpan={8}>Data is loading...</td>
            </tr>
          ) : (
            faculty
              .filter((user) => user.role === "faculty")
              .map((user) => {
                if (user.role === "faculty" && user.mobile_no !== null) {
                  return (
                    <tr key={user.id}>
                      <td>{user.id}</td>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.mobile_no}</td>
                      <td>{user.date_of_birth}</td>
                      <td>
                        <button>Edit</button>
                        <button>Delete</button>
                      </td>
                    </tr>
                  );
                } else {
                  return (
                    <tr key={user.id}>
                      <td>{user.id}</td>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>
                        <button
                          onClick={() => navigate(`/faculty-form/${user.id}`)}
                        >
                          Add
                        </button>
                      </td>
                    </tr>
                  );
                }
              })
          )}
        </tbody>
      </table>
    </>
  );
};

export default FacultyTable;
