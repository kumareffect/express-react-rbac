import { createUsersTable } from "../db/createUserTable.js";
import { createAdminTable } from "../db/createAdminTable.js";
import { createFacultyTable } from "../db/createFacultyTable.js";
import { createStudentTable } from "../db/createStudentTable.js";

const setup = async () => {
  try {
    console.log("DB Setup starting...");
    await createUsersTable();
    await createAdminTable();
    await createFacultyTable();
    await createStudentTable();
    console.log("DB Setup completed.");
    process.exit(0);
  } catch (err) {
    console.log("Setup failed", err);
    process.exit(1);
  }
};

setup();
