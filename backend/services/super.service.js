import database from "../config/database.js";
import { cryptedPassword } from "../utils/hash.util.js";
import dotenv from "dotenv";

dotenv.config();

export const adminBootstrap = async () => {
  const [admin] = await database.query(
    "SELECT id from users WHERE role='super_admin' LIMIT 1",
  );

  if (admin.length > 0) {
    console.log("Super Admin already exist");
    return null;
  }

  const hashedPassword = await cryptedPassword(
    process.env.SUPER_ADMIN_PASSWORD,
  );

  const [result] = await database.query(
    "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
    [
      "Super Admin",
      process.env.SUPER_ADMIN_EMAIL,
      hashedPassword,
      "super_admin",
    ],
  );

  console.log("Super Admin created");

  return {
    id: result.insertId,
    name: "Super Admin",
    type: "super_admin",
  };
};
