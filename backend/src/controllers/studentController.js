import { StudentProfile } from '../models/StudentProfile.js';
import { Availability } from '../models/Availability.js';
import { Job } from '../models/Job.js';
import { Application } from '../models/Application.js';
import { validateRequired, validateTimeSlot, validateArea } from '../middleware/validation.js';

export const studentController = {
    async getProfile(req, res, next) {
        try {
            const profile = await StudentProfile.findByUserId(req.user.id);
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
            const { full_name, college_name, preferred_areas } = req.body;

            const missing = validateRequired(['full_name', 'college_name'], req.body);
            if (missing.length > 0) {
                return res.status(400).json({ error: 'Missing required fields', fields: missing });
            }

            // Validate preferred areas
            if (preferred_areas && Array.isArray(preferred_areas)) {
                for (const area of preferred_areas) {
                    if (!validateArea(area)) {
                        return res.status(400).json({ error: `Invalid area: ${area}` });
                    }
                }
            }

            const existingProfile = await StudentProfile.findByUserId(req.user.id);

            let profile;
            if (existingProfile) {
                profile = await StudentProfile.update({
                    user_id: req.user.id,
                    full_name,
                    college_name,
                    preferred_areas: preferred_areas || []
                });
            } else {
                profile = await StudentProfile.create({
                    user_id: req.user.id,
                    full_name,
                    college_name,
                    preferred_areas: preferred_areas || []
                });
            }

            res.json(profile);
        } catch (error) {
            next(error);
        }
    },

    async getAvailability(req, res, next) {
        try {
            const profile = await StudentProfile.findByUserId(req.user.id);
            if (!profile) {
                return res.status(404).json({ error: 'Profile not found' });
            }

            const availability = await Availability.findByStudentId(profile.id);
            res.json(availability);
        } catch (error) {
            next(error);
        }
    },

    async addAvailability(req, res, next) {
        try {
            const { date, time_slot } = req.body;

            const missing = validateRequired(['date', 'time_slot'], req.body);
            if (missing.length > 0) {
                return res.status(400).json({ error: 'Missing required fields', fields: missing });
            }

            if (!validateTimeSlot(time_slot)) {
                return res.status(400).json({ error: 'Invalid time slot. Must be morning, afternoon, or evening' });
            }

            const profile = await StudentProfile.findByUserId(req.user.id);
            if (!profile) {
                return res.status(404).json({ error: 'Profile not found. Please create your profile first.' });
            }

            // Check for duplicate
            const existing = await Availability.findByDateAndTimeSlot(profile.id, date, time_slot);
            if (existing) {
                return res.status(409).json({ error: 'You already have availability set for this date and time slot' });
            }

            const availability = await Availability.create({
                student_id: profile.id,
                date,
                time_slot
            });

            res.status(201).json(availability);
        } catch (error) {
            next(error);
        }
    },

    async deleteAvailability(req, res, next) {
        try {
            const { id } = req.params;

            const profile = await StudentProfile.findByUserId(req.user.id);
            if (!profile) {
                return res.status(404).json({ error: 'Profile not found' });
            }

            const deleted = await Availability.delete(id, profile.id);
            if (!deleted) {
                return res.status(404).json({ error: 'Availability not found' });
            }

            res.json({ message: 'Availability deleted successfully' });
        } catch (error) {
            next(error);
        }
    },

    async browseJobs(req, res, next) {
        try {
            const { area, date, time_slot } = req.query;

            const filters = {};
            if (area) {
                if (!validateArea(area)) {
                    return res.status(400).json({ error: 'Invalid area' });
                }
                filters.area = area;
            }
            if (date) filters.date = date;
            if (time_slot) {
                if (!validateTimeSlot(time_slot)) {
                    return res.status(400).json({ error: 'Invalid time slot' });
                }
                filters.time_slot = time_slot;
            }

            const jobs = await Job.findAll(filters);
            res.json(jobs);
        } catch (error) {
            next(error);
        }
    },

    async applyToJob(req, res, next) {
        try {
            const { job_id } = req.body;

            if (!job_id) {
                return res.status(400).json({ error: 'Missing job_id' });
            }

            const profile = await StudentProfile.findByUserId(req.user.id);
            if (!profile) {
                return res.status(404).json({ error: 'Profile not found. Please create your profile first.' });
            }

            // Check if job exists and is open
            const job = await Job.findById(job_id);
            if (!job) {
                return res.status(404).json({ error: 'Job not found' });
            }

            if (job.is_closed) {
                return res.status(400).json({ error: 'This job is closed and no longer accepting applications' });
            }

            // Check for duplicate application
            const existingApp = await Application.checkDuplicateApplication(job_id, profile.id);
            if (existingApp) {
                return res.status(409).json({ error: 'You have already applied to this job' });
            }

            const application = await Application.create({
                job_id,
                student_id: profile.id
            });

            res.status(201).json(application);
        } catch (error) {
            if (error.message === 'You have already applied to this job') {
                return res.status(409).json({ error: error.message });
            }
            next(error);
        }
    },

    async getMyApplications(req, res, next) {
        try {
            const profile = await StudentProfile.findByUserId(req.user.id);
            if (!profile) {
                return res.status(404).json({ error: 'Profile not found' });
            }

            const applications = await Application.findByStudentId(profile.id);
            res.json(applications);
        } catch (error) {
            next(error);
        }
    }
};
