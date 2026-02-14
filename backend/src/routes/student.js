import express from 'express';
import { studentController } from '../controllers/studentController.js';
import { authMiddleware, roleCheck } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication and student role
router.use(authMiddleware);
router.use(roleCheck('student'));

// Profile
router.get('/profile', studentController.getProfile);
router.put('/profile', studentController.updateProfile);

// Availability
router.get('/availability', studentController.getAvailability);
router.post('/availability', studentController.addAvailability);
router.delete('/availability/:id', studentController.deleteAvailability);

// Jobs
router.get('/jobs', studentController.browseJobs);
router.post('/applications', studentController.applyToJob);
router.get('/applications', studentController.getMyApplications);

export default router;
