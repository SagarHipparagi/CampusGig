import { EmployerProfile } from '../models/EmployerProfile.js';
import { Job } from '../models/Job.js';
import { Application } from '../models/Application.js';
import { validateRequired, validateTimeSlot, validateArea, validateApplicationStatus } from '../middleware/validation.js';

export const employerController = {
    async getProfile(req, res, next) {
        try {
            const profile = await EmployerProfile.findByUserId(req.user.id);
            if (!profile) {
                return res.status(404).json({ error: 'Profile not found' });
            }
            res.json(profile);
        } catch (error) {
            next(error);
        }
    },

    async updateProfile(req, res, next) {
        try {
            const { business_name, contact_person, phone } = req.body;

            const missing = validateRequired(['business_name', 'contact_person', 'phone'], req.body);
            if (missing.length > 0) {
                return res.status(400).json({ error: 'Missing required fields', fields: missing });
            }

            const existingProfile = await EmployerProfile.findByUserId(req.user.id);

            let profile;
            if (existingProfile) {
                profile = await EmployerProfile.update({
                    user_id: req.user.id,
                    business_name,
                    contact_person,
                    phone
                });
            } else {
                profile = await EmployerProfile.create({
                    user_id: req.user.id,
                    business_name,
                    contact_person,
                    phone
                });
            }

            res.json(profile);
        } catch (error) {
            next(error);
        }
    },

    async postJob(req, res, next) {
        try {
            const { title, date, time_slot, area, pay, workers_required, job_type } = req.body;

            const missing = validateRequired(
                ['title', 'date', 'time_slot', 'area', 'pay', 'workers_required', 'job_type'],
                req.body
            );
            if (missing.length > 0) {
                return res.status(400).json({ error: 'Missing required fields', fields: missing });
            }

            if (!validateTimeSlot(time_slot)) {
                return res.status(400).json({ error: 'Invalid time slot. Must be morning, afternoon, or evening' });
            }

            if (!validateArea(area)) {
                return res.status(400).json({ error: 'Invalid area' });
            }

            if (pay <= 0) {
                return res.status(400).json({ error: 'Pay must be greater than 0' });
            }

            if (workers_required <= 0) {
                return res.status(400).json({ error: 'Workers required must be greater than 0' });
            }

            const profile = await EmployerProfile.findByUserId(req.user.id);
            if (!profile) {
                return res.status(404).json({ error: 'Profile not found. Please create your profile first.' });
            }

            const job = await Job.create({
                employer_id: profile.id,
                title,
                date,
                time_slot,
                area,
                pay,
                workers_required,
                job_type
            });

            res.status(201).json(job);
        } catch (error) {
            next(error);
        }
    },

    async getMyJobs(req, res, next) {
        try {
            const profile = await EmployerProfile.findByUserId(req.user.id);
            if (!profile) {
                return res.status(404).json({ error: 'Profile not found' });
            }

            const jobs = await Job.findByEmployerId(profile.id);
            res.json(jobs);
        } catch (error) {
            next(error);
        }
    },

    async getJobApplicants(req, res, next) {
        try {
            const { jobId } = req.params;

            const job = await Job.findById(jobId);
            if (!job) {
                return res.status(404).json({ error: 'Job not found' });
            }

            // Verify this employer owns the job
            const profile = await EmployerProfile.findByUserId(req.user.id);
            if (!profile || job.employer_id !== profile.id) {
                return res.status(403).json({ error: 'You do not have permission to view this job' });
            }

            const applicants = await Application.findByJobId(jobId);
            res.json(applicants);
        } catch (error) {
            next(error);
        }
    },

    async updateApplicationStatus(req, res, next) {
        try {
            const { applicationId } = req.params;
            const { status } = req.body;

            if (!status) {
                return res.status(400).json({ error: 'Missing status' });
            }

            if (!validateApplicationStatus(status)) {
                return res.status(400).json({ error: 'Invalid status. Must be pending, selected, or rejected' });
            }

            // Get application details
            const applications = await Application.findByJobId(req.body.job_id);
            const application = applications.find(app => app.id === parseInt(applicationId));

            if (!application) {
                return res.status(404).json({ error: 'Application not found' });
            }

            // Verify employer owns this job
            const job = await Job.findById(application.job_id);
            const profile = await EmployerProfile.findByUserId(req.user.id);

            if (!profile || job.employer_id !== profile.id) {
                return res.status(403).json({ error: 'You do not have permission to update this application' });
            }

            const updated = await Application.updateStatus(applicationId, application.job_id, status);
            res.json(updated);
        } catch (error) {
            next(error);
        }
    },

    async closeJob(req, res, next) {
        try {
            const { jobId } = req.params;

            const profile = await EmployerProfile.findByUserId(req.user.id);
            if (!profile) {
                return res.status(404).json({ error: 'Profile not found' });
            }

            const job = await Job.updateClosedStatus(jobId, profile.id, true);
            if (!job) {
                return res.status(404).json({ error: 'Job not found or you do not have permission to close it' });
            }

            res.json({ message: 'Job closed successfully', job });
        } catch (error) {
            next(error);
        }
    }
};
