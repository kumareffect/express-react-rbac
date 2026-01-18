import { superAdminBootstrap } from "../services/superAdmin.service.js";

export const registerFirstSuperAdmin = async (req, res) => {
  try {
    const admin = await superAdminBootstrap(req.body);

    res.status(200).json({ message: "Successfuly Registerd Admin", admin });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
