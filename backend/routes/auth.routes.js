import express from 'express';
import { insertAdminProfile } from '../controllers/admin.controller.js';
import { adminLogin, profileLogin } from '../controllers/auth.controller.js';
import insertFacultyProfile from '../controllers/faculty.controller.js';
import { insertStudentProfile } from '../controllers/student.controller.js';
import { registerUser } from '../controllers/user.controller.js';
import auth from '../middleware/loginAuth.js';
import requireRole from '../middleware/requireRole.js';
import { fetchAdminProfile, fetchAdminProfileById, updateAdminProfile, deleteAdminProfileById, fetchFacultyProfile, fetchFacultyProfileById, updateFacultyProfile, deleteFacultyProfileById, fetchStudentProfile, fetchStudentProfileById, updateStudentProfile, deleteStudentProfileById } from '../controllers/userProfile.controller.js';

const router = express.Router();

// For All Users Only for login purpose
router.post('/user/login', adminLogin);
router.post('/user/register', auth, requireRole('super_admin'), registerUser);
router.get('/user/profile', auth, profileLogin);

// For Add Button ---->

// For Admin Profile
router.post('/profile/admin', auth, requireRole('super_admin'), insertAdminProfile);

// For Hod & Faculty Profile
router.post('/profile/faculty', auth, requireRole('super_admin'), insertFacultyProfile);

// For Student Profile
router.post('/profile/student', auth, requireRole('super_admin'), insertStudentProfile);

// -----------------------------------------

// For Respected Tables, Fill Up Inputs
// For Edit And Delete Buttons

// For User + Admin Profile
router.get('/profile/admin', auth, requireRole('super_admin'), fetchAdminProfile);
router.get('/profile/admin/:userId', auth, requireRole('super_admin'), fetchAdminProfileById);
router.put('/profile/admin', auth, requireRole('super_admin'), updateAdminProfile);
router.delete('/profile/admin/:userId', auth, requireRole('super_admin'), deleteAdminProfileById);

// For User + Hod & Faculty Profile
router.get('/profile/faculty', auth, requireRole('super_admin'), fetchFacultyProfile);
router.get('/profile/faculty/:userId', auth, requireRole('super_admin'), fetchFacultyProfileById);
router.put('/profile/faculty', auth, requireRole('super_admin'), updateFacultyProfile);
router.delete('/profile/faculty/:userId', auth, requireRole('super_admin'), deleteFacultyProfileById);

// For User + Student Profile
router.get('/profile/student', auth, requireRole('super_admin'), fetchStudentProfile);
router.get('/profile/student/:userId', auth, requireRole('super_admin'), fetchStudentProfileById);
router.put('/profile/student', auth, requireRole('super_admin'), updateStudentProfile);
router.delete('/profile/student/:userId', auth, requireRole('super_admin'), deleteStudentProfileById);

export default router;
