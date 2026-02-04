import database from "../config/database.js";

export const createFacultyTable = async () => {
  await database.query(`
        CREATE TABLE IF NOT EXISTS faculties(
        faculty_id INT(10) AUTO_INCREMENT PRIMARY KEY,
        mobile_no VARCHAR(15) UNIQUE NOT NULL,
        date_of_birth DATE,
        user_id INT(10),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE RESTRICT
        ) ENGINE=InnoDB
        `);

  console.log("Faculty table ready");
};
