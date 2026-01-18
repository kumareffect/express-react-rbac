import express from "express";
import { registerFirstSuperAdmin } from "../controllers/superAdmin.controller.js";

const router = express.Router();

router.post("/super-admin-register", registerFirstSuperAdmin);

export default router;
