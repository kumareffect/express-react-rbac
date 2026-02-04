import database from "../config/database.js";

const adminProfile = async ({ mobileNo, userId }) => {
  await database.query(
    "INSERT INTO admins (mobile_no, user_id) VALUES (?, ?)",
    [mobileNo, userId],
  );
};

export default adminProfile;
