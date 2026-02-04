import adminProfile from "../services/admin.service.js";

const insertAdminProfile = async (req, res) => {
  await adminProfile(req.body);

  res.status(200).json({ message: "Admin profile added" });
};

export default insertAdminProfile;
