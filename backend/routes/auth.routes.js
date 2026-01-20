import express from "express";
import { adminLogin } from "../controllers/auth.controller.js";
import { profileLogin } from "../controllers/auth.controller.js";
import auth from "../middleware/loginAuth.js";
import { registerSuperAdmin } from "../controllers/superAdmin.controller.js";

const router = express.Router();

router.post("/user/login", adminLogin);
router.get("/user/profile", auth, profileLogin);
router.post("/user/register", registerSuperAdmin);

export default router;
