import { useSelector } from "react-redux";
import "./Table.css";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchStudentProfile } from "../redux/slices/userSlice";
import { useNavigate } from "react-router-dom";

const StudentTable = () => {
  const student = useSelector((state) => state.user.studentProfile);
  const dispatch = useDispatch();

  const navigate = useNavigate();

  useEffect(() => {
    dispatch(fetchStudentProfile());
  }, [dispatch]);

  const showFullHeader = student?.some((user) => user.address !== null);

  return (
    <>
      <table>
        <tbody>
          {showFullHeader ? (
            <tr>
              <th>Id</th>
              <th>Name</th>
              <th>Email</th>
              <th>Address</th>
              <th>Father's Name</th>
              <th>Mother's Name</th>
              <th>Acedemics</th>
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

          {!student ? (
            <tr>
              <td colSpan={8}>Data is loading...</td>
            </tr>
          ) : (
            student
              .filter((user) => user.role === "student")
              .map((user) => {
                if (user.address !== null) {
                  return (
                    <tr key={user.id}>
                      <td>{user.id}</td>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.address}</td>
                      <td>{user.father_name}</td>
                      <td>{user.mother_name}</td>
                      <td>{user.academics}</td>
                      <td>
                        <button
                          onClick={() =>
                            navigate(`/edit-user-student/${user.id}`)
                          }
                        >
                          Edit
                        </button>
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
                          onClick={() => navigate(`/student-form/${user.id}`)}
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

export default StudentTable;
