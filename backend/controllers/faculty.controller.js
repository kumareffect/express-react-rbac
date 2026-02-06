import { facultyProfile } from "../services/faculty.service.js";

const insertFacultyProfile = async (req, res) => {
  await facultyProfile(req.body);

  res.status(200).json({ message: "Faculty successfully added" });
};

export default insertFacultyProfile;
