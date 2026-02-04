import database from "../config/database.js";

const facultyProfile = async ({ mobileNo, dob, userId }) => {
  await database.query(
    "INSERT INTO faculties (mobile_no, date_of_birth, user_id) VALUES (?, ?, ?)",
    [mobileNo, dob, userId],
  );
};

export default facultyProfile;
