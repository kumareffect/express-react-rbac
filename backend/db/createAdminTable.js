import database from "../config/database.js";

export const createAdminTable = async () => {
  await database.query(`
        CREATE TABLE IF NOT EXISTS admins(
        admin_id INT(10) AUTO_INCREMENT PRIMARY KEY,
        mobile_no VARCHAR(15) NOT NULL,
        user_id INT(10),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE RESTRICT
        ) ENGINE=InnoDB
        `);
};
