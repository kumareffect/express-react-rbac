import database from "../config/database.js";
import { cryptedPassword } from "../utils/hash.util.js";

export const superAdminBootstrap = async ({
  name,
  email,
  password,
  date_of_birth,
  mobile_no,
  profile_photo,
}) => {
  const [admin] = await database.query("SELECT admin_id from admins LIMIT 1");

  if (admin.length > 0) throw new Error("Super Admin already exist");

  const hashedPassword = await cryptedPassword(password);

  const [result] = await database.query(
    "INSERT INTO admins (name, email, password, date_of_birth, mobile_no, profile_photo, role) VALUES (?, ?, ?, ?, ?, ?, ?)",
    [
      name,
      email,
      hashedPassword,
      date_of_birth,
      mobile_no,
      profile_photo,
      "super_admin",
    ],
  );

  return {
    id: result.insertId,
    name,
    email,
    type: "super_admin",
  };
};
