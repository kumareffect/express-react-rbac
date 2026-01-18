import bcrypt from "bcryptjs";
import dotenv from "dotenv";

import database from "../config/database.js";

dotenv.config();

export const superAdminLogin = async ({ email, password }) => {
  const [rows] = await database.query("SELECT * FROM admins WHERE email = ?", [
    email,
  ]);

  const admin = rows[0];

  if (rows.length === 0) throw new Error("Email or Password is wrong");

  const isMatching = await bcrypt.compare(password, admin.password);

  if (isMatching) {
    return {
      id: admin.admin_id,
      name: admin.name,
      email: admin.email,
    };
  }
};
