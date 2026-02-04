import bcrypt from "bcryptjs";
import dotenv from "dotenv";

import database from "../config/database.js";

dotenv.config();

export const userLogin = async ({ email, password }) => {
  const [rows] = await database.query("SELECT * FROM users WHERE email = ?", [
    email,
  ]);

  if (rows.length === 0) throw new Error("Email or Password is wrong");

  const admin = rows[0];

  const isMatching = await bcrypt.compare(password, admin.password);

  if (isMatching) {
    return {
      id: admin.id,
      role: admin.role,
    };
  }
};
