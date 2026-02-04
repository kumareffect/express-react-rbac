import express from "express";
import { adminLogin } from "../controllers/auth.controller.js";
import { profileLogin } from "../controllers/auth.controller.js";
import auth from "../middleware/loginAuth.js";
import requireRole from "../middleware/requireRole.js";
import { registerUser } from "../controllers/user.controller.js";
import { fetchStudent } from "../services/fetchUser.js";
import { fetchFaculty } from "../services/fetchUser.js";
import { fetchAdmin } from "../services/fetchUser.js";
import insertStudentProfile from "../controllers/student.controller.js";
import insertAdminProfile from "../controllers/admin.controller.js";
import insertFacultyProfile from "../controllers/faculty.controller.js";

const router = express.Router();

router.post("/user/login", adminLogin);
router.get("/user/profile", auth, profileLogin);
router.post("/user/register", auth, requireRole("super_admin"), registerUser);

// Stduent Only
router.post(
  "/student/profile",
  auth,
  requireRole("super_admin"),
  insertStudentProfile,
);
router.get("/student/profile", auth, requireRole("super_admin"), fetchStudent);

// Admin Only
router.post(
  "/admin/profile",
  auth,
  requireRole("super_admin"),
  insertAdminProfile,
);
router.get("/admin/profile", auth, requireRole("super_admin"), fetchAdmin);

// Faculty Onley
router.post(
  "/faculty/profile",
  auth,
  requireRole("super_admin"),
  insertFacultyProfile,
);
export default router;
router.get("/faculty/profile", auth, requireRole("super_admin"), fetchFaculty);
