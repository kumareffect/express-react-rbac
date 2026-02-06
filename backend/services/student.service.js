import database from "../config/database.js";

export const studentProfile = async ({
  address,
  fatherName,
  motherName,
  academics,
  userId,
}) => {
  await database.query(
    `INSERT INTO students (address, father_name, mother_name, academics, user_id) VALUES (?, ?, ?, ?, ?)`,
    [address, fatherName, motherName, academics, userId],
  );
};
