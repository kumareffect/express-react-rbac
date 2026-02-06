import { studentProfile } from "../services/student.service.js";

export const insertStudentProfile = async (req, res) => {
  await studentProfile(req.body);

  res.status(200).json({ message: "Added student profile" });
};
