import express from "express";
import { adminLogin } from "../controllers/auth.controller.js";
import { profileLogin } from "../controllers/auth.controller.js";
import auth from "../middleware/loginAuth.js";

const router = express.Router();

router.post("/user", adminLogin);
router.get("/user", auth, profileLogin);

export default router;
