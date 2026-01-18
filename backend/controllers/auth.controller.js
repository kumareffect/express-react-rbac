import { superAdminLogin } from "../services/auth.service.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const SECRETS = process.env.SECRETS;
export const adminLogin = async (req, res) => {
  const admin = await superAdminLogin(req.body);

  if (!admin) {
    return res.status(400).json({ message: "Invalid Credential" });
  }

  const token = jwt.sign({ id: admin.id, role: "admin" }, SECRETS, {
    expiresIn: "1h",
  });

  res.json({
    message: "Success",
    token,
  });
};

export const profileLogin = async (req, res) => {
  res.json({
    message: "Success",
    id: req.user.id,
    role: req.user.role,
    iat: req.user.iat,
    exp: req.user.exp,
  });
};
