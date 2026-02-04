import studentProfile from "../services/student.service.js";

const insertStudentProfile = async (req, res) => {
  await studentProfile(req.body);

  res.status(200).json({ message: "Added student profile" });
};

export default insertStudentProfile;
