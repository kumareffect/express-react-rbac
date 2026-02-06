import database from '../config/database.js';
import { cryptedPassword } from '../utils/hash.util.js';

// FOR ADMIN
export const fetchAdmin = async () => {
  const [rows] = await database.query("SELECT u.*, a.* FROM users u LEFT JOIN admins a ON u.id = a.user_id WHERE u.role = 'admin'");
  return rows;
};

export const fetchAdminById = async ({ userId }) => {
  const [rows] = await database.query(`SELECT u.*, a.* FROM users u LEFT JOIN admins a ON u.id = a.user_id WHERE u.role = 'admin' AND u.id=?  `, [userId]);

  return rows[0]; // single admin object
};

export const updateAdmin = async ({ name, email, password, mobileNo, userId }) => {
  const hashedPassword = await cryptedPassword(password);
  await database.query('UPDATE users u LEFT JOIN admins a ON u.id = a.user_id SET u.name=?, u.email=?, u.password=?, a.mobile_no=? WHERE u.id=?', [name, email, hashedPassword, mobileNo, userId]);
};

export const deleteAdminById = async ({ userId }) => {
  await database.query('DELETE FROM admins WHERE user_id =?', [userId]);
  await database.query('DELETE FROM users WHERE id = ?', [userId]);
};

// FOR FACULTY & HOD
export const fetchFaculty = async () => {
  const [rows] = await database.query("SELECT u.*, f.* FROM users u LEFT JOIN faculties f ON u.id = f.user_id WHERE u.role = 'faculty'");
  return rows;
};

export const fetchFacultyById = async ({ userId }) => {
  const [rows] = await database.query(`SELECT u.*, f.* FROM users u LEFT JOIN faculties f ON u.id = f.user_id WHERE u.role='faculty' AND u.id=?`, [userId]);
  return rows[0];
};

export const updateFaculty = async ({ name, email, password, mobileNo, dateOfBirth, userId }) => {
  const hashedPassword = await cryptedPassword(password);
  await database.query(`UPDATE users u LEFT JOIN faculties f ON u.id = f.user_id SET u.name=?, u.email=?, u.password=?, f.mobile_no=?, f.date_of_birth=? WHERE u.id = ?`, [name, email, hashedPassword, mobileNo, dateOfBirth, userId]);
};

export const deleteFacultyById = async ({ userId }) => {
  await database.query(`DELETE FROM faculties WHERE user_id = ?`, [userId]);
  await database.query(`DELETE FROM users WHERE id = ?`, [userId]);
};

// FOR STUDENT
export const fetchStudent = async () => {
  const [rows] = await database.query(`SELECT u.*, s.* FROM users u LEFT JOIN students s ON u.id = s.user_id WHERE u.role = 'student'`);
  return rows;
};

export const fetchStudentById = async ({ userId }) => {
  const [rows] = await database.query(`SELECT u.*, s.* FROM users u LEFT JOIN students s ON u.id = s.user_id WHERE u.role='student' AND u.id=?`, [userId]);
  return rows[0];
};

export const updateStudent = async ({ name, email, password, address, fatherName, motherName, academics, userId }) => {
  const hashedPassword = await cryptedPassword(password);
  await database.query(`UPDATE users u LEFT JOIN students s ON u.id = s.user_id SET u.name=?, u.email=?, u.password=?, s.address=?, s.father_name=?, s.mother_name=?, s.academics=? WHERE u.id = ?`, [name, email, hashedPassword, address, fatherName, motherName, academics, userId]);
};

export const deleteStudentById = async ({ userId }) => {
  await database.query('DELETE FROM students WHERE user_id = ?', [userId]);
  await database.query('DELETE FROM users WHERE id = ?', [userId]);
};
