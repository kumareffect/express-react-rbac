import { fetchAdmin, fetchAdminById, updateAdmin, deleteAdminById, fetchFaculty, fetchFacultyById, updateFaculty, deleteFacultyById, fetchStudent, fetchStudentById, updateStudent, deleteStudentById } from '../services/userProfile.service.js';

// FOR ADMIN

export const fetchAdminProfile = async (req, res) => {
  const admin = await fetchAdmin();
  res.status(200).json({ admin });
};

export const fetchAdminProfileById = async (req, res) => {
  const admin = await fetchAdminById({ userId: req.params.userId }); // cause my service need {userId}
  res.status(200).json({ admin });
};

export const updateAdminProfile = async (req, res) => {
  try {
    await updateAdmin(req.body);
    res.status(200).json({ message: 'Admin Updated sucess' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const deleteAdminProfileById = async (req, res) => {
  await deleteAdminById({ userId: req.params.userId });
  console.log('Api is hit -> ', req.params.userId);
  res.status(200).json({ message: 'Admin Deleted' });
};

// FOR FACULTY & HOD

export const fetchFacultyProfile = async (req, res) => {
  const faculty = await fetchFaculty();
  res.status(200).json({ faculty });
};

export const fetchFacultyProfileById = async (req, res) => {
  const faculty = await fetchFacultyById({ userId: req.params.userId });
  res.status(200).json({ faculty });
};

export const updateFacultyProfile = async (req, res) => {
  await updateFaculty(req.body);
  res.status(200).json({ message: 'Faculty Updated' });
};

export const deleteFacultyProfileById = async (req, res) => {
  await deleteFacultyById({ userId: req.params.userId });
  res.status(200).json({ message: 'Faculty Deleted' });
};

// FOR STUDENT

export const fetchStudentProfile = async (req, res) => {
  const student = await fetchStudent();
  res.status(200).json({ student });
};

export const fetchStudentProfileById = async (req, res) => {
  const student = await fetchStudentById({ userId: req.params.userId });
  res.status(200).json({ student });
};

export const updateStudentProfile = async (req, res) => {
  await updateStudent(req.body);
  res.status(200).json({ message: 'Student updated' });
};

export const deleteStudentProfileById = async (req, res) => {
  await deleteStudentById({ userId: req.params.userId });
  res.status(200).json({ message: 'Student deleted' });
};
