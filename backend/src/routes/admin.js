import express from 'express';
import { adminController } from '../controllers/adminController.js';
import { authMiddleware, roleCheck } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication and admin role
router.use(authMiddleware);
router.use(roleCheck('admin'));

// User management
router.get('/users', adminController.getAllUsers);
router.put('/users/:userId/status', adminController.toggleUserStatus);

// Job oversight
router.get('/jobs', adminController.getAllJobs);
router.post('/jobs/:jobId/complete', adminController.markJobCompleted);

// Applications
router.get('/applications', adminController.getAllApplications);

export default router;
