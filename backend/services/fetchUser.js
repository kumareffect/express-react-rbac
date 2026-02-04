import database from "../config/database.js";

export const fetchStudent = async (req, res) => {
  const [student] = await database.query(
    `SELECT u.*, s.* FROM users u LEFT JOIN students s ON u.id = s.user_id WHERE u.role = 'student'`,
  );

  res.status(200).json({ student });
};

export const fetchAdmin = async (req, res) => {
  const [admin] = await database.query(
    "SELECT u.*, a.* FROM users u LEFT JOIN admins a ON u.id = a.user_id WHERE u.role = 'admin'",
  );

  res.status(200).json({ admin });
};

export const fetchFaculty = async (req, res) => {
  const [faculty] = await database.query(
    "SELECT u.*, f.* FROM users u LEFT JOIN faculties f ON u.id = f.user_id WHERE u.role = 'faculty'",
  );

  res.status(200).json({ faculty });
};
