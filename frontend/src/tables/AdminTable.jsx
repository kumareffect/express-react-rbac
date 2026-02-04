import { useSelector } from "react-redux";
import "./Table.css";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchAdminProfile } from "../redux/slices/userSlice";
import { useNavigate } from "react-router-dom";

const AdminTable = () => {
  const admin = useSelector((state) => state.user.adminProfile);
  const dispatch = useDispatch();

  const navigate = useNavigate();

  useEffect(() => {
    dispatch(fetchAdminProfile());
  }, [dispatch]);

  const showFullHeader = admin?.some((user) => user.mobile_no !== null);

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

          {!admin ? (
            <tr>
              <td colSpan={8}>Data is loading...</td>
            </tr>
          ) : (
            admin
              .filter((user) => user.role === "admin")
              .map((user) => {
                if (user.role === "admin" && user.mobile_no !== null) {
                  return (
                    <tr key={user.id}>
                      <td>{user.id}</td>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.mobile_no}</td>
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
                          onClick={() => navigate(`/admin-form/${user.id}`)}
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

export default AdminTable;
