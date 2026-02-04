import database from "../config/database.js";

export const createStudentTable = async () => {
  await database.query(`
        CREATE TABLE IF NOT EXISTS students (
        student_id INT(10) AUTO_INCREMENT PRIMARY KEY,
        address VARCHAR(255) NOT NULL,
        father_name VARCHAR(100) NOT NULL,
        mother_name VARCHAR(100) NOT NULL,
        acdemics VARCHAR(100) NOT NULL,
        user_id INT(10),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE RESTRICT 
        ) ENGINE=InnoDB;
        `);
  console.log("student_profiles table ready");
};
