import express from 'express';
import { employerController } from '../controllers/employerController.js';
import { authMiddleware, roleCheck } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication and employer role
router.use(authMiddleware);
router.use(roleCheck('employer'));

// Profile
router.get('/profile', employerController.getProfile);
router.put('/profile', employerController.updateProfile);

// Jobs
router.post('/jobs', employerController.postJob);
router.get('/jobs', employerController.getMyJobs);
router.post('/jobs/:jobId/close', employerController.closeJob);

// Applicants
router.get('/jobs/:jobId/applicants', employerController.getJobApplicants);
router.put('/applications/:applicationId', employerController.updateApplicationStatus);

export default router;
