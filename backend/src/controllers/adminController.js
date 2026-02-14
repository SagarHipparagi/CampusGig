import { User } from '../models/User.js';
import { Job } from '../models/Job.js';
import { Application } from '../models/Application.js';

export const adminController = {
    async getAllUsers(req, res, next) {
        try {
            const users = await User.findAll();
            res.json(users);
        } catch (error) {
            next(error);
        }
    },

    async toggleUserStatus(req, res, next) {
        try {
            const { userId } = req.params;
            const { is_active } = req.body;

            if (typeof is_active !== 'boolean') {
                return res.status(400).json({ error: 'is_active must be a boolean value' });
            }

            const user = await User.updateActiveStatus(userId, is_active);
            if (!user) {
                return res.status(404).json({ error: 'User not found' });
            }

            res.json({
                message: `User ${is_active ? 'activated' : 'deactivated'} successfully`,
                user
            });
        } catch (error) {
            next(error);
        }
    },

    async getAllJobs(req, res, next) {
        try {
            const jobs = await Job.getAllForAdmin();
            res.json(jobs);
        } catch (error) {
            next(error);
        }
    },

    async getAllApplications(req, res, next) {
        try {
            const applications = await Application.getAllForAdmin();
            res.json(applications);
        } catch (error) {
            next(error);
        }
    },

    async markJobCompleted(req, res, next) {
        try {
            const { jobId } = req.params;

            // Admin can close any job
            const job = await Job.findById(jobId);
            if (!job) {
                return res.status(404).json({ error: 'Job not found' });
            }

            const updated = await Job.updateClosedStatus(jobId, job.employer_id, true);
            res.json({ message: 'Job marked as completed', job: updated });
        } catch (error) {
            next(error);
        }
    }
};
