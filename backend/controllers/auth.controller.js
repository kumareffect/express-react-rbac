import { userLogin } from "../services/auth.service.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const SECRETS = process.env.SECRETS;
export const adminLogin = async (req, res) => {
  const user = await userLogin(req.body);

  if (!user) {
    return res.status(400).json({ message: "Invalid Credential" });
  }

  const token = jwt.sign({ id: user.id, role: user.role }, SECRETS, {
    expiresIn: "6d",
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
