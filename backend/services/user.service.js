import database from "../config/database.js";
import { cryptedPassword } from "../utils/hash.util.js";
import dotenv from "dotenv";

dotenv.config();

export const createUser = async ({ name, email, password, role }) => {
  const hashedPassword = await cryptedPassword(password);

  const [result] = await database.query(
    "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
    [name, email, hashedPassword, role],
  );

  console.log("User created");

  return {
    id: result.insertId,
    name,
    type: role,
  };
};
