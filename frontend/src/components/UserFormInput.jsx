const UserFormInput = ({ data, onChange, showRole = false }) => {
  return (
    <>
      <input
        type="text"
        id="name"
        placeholder="name"
        name="name"
        value={data.name}
        onChange={onChange}
      />
      <br />

      <input
        type="email"
        id="email"
        placeholder="Email"
        name="email"
        value={data.email}
        onChange={onChange}
      />

      <br />

      <input
        type="password"
        id="password"
        placeholder="Password"
        name="password"
        value={data.password}
        onChange={onChange}
      />

      {showRole && (
        <select name="role" onChange={onChange}>
          <option value="">Select Role</option>
          <option value="admin">Admin</option>
          <option value="user">User</option>
          <option value="hod">HOD</option>
          <option value="faculty">Faculty</option>
          <option value="student">Student</option>
        </select>
      )}
    </>
  );
};

export default UserFormInput;
