import { createUser } from "../services/user.service.js";

export const registerUser = async (req, res) => {
  const user = await createUser(req.body);

  try {
    if (user) {
      res.status(200).json({ message: "User registered" });
    }
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
