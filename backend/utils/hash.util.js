import bcrypt from "bcryptjs";

export const cryptedPassword = async (password) => {
  return await bcrypt.hash(password, 10);
};
