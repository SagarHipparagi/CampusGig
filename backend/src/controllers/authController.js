import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { StudentProfile } from '../models/StudentProfile.js';
import { EmployerProfile } from '../models/EmployerProfile.js';
import { validateEmail, validateRequired, validateRole } from '../middleware/validation.js';

export const authController = {
    async register(req, res, next) {
        try {
            const { email, password, role, full_name, college_name, business_name, contact_person, phone } = req.body;

            // Validation
            const missing = validateRequired(['email', 'password', 'role'], req.body);
            if (missing.length > 0) {
                return res.status(400).json({ error: 'Missing required fields', fields: missing });
            }

            if (!validateEmail(email)) {
                return res.status(400).json({ error: 'Invalid email format' });
            }

            if (!validateRole(role)) {
                return res.status(400).json({ error: 'Invalid role. Must be student, employer, or admin' });
            }

            if (password.length < 6) {
                return res.status(400).json({ error: 'Password must be at least 6 characters' });
            }

            // Check if user already exists
            const existingUser = await User.findByEmail(email);
            if (existingUser) {
                return res.status(409).json({ error: 'Email already registered' });
            }

            // Hash password
            const password_hash = await bcrypt.hash(password, 10);

            // Create user
            const user = await User.create({ email, password_hash, role });

            // Create role-specific profile
            if (role === 'student') {
                if (!full_name || !college_name) {
                    return res.status(400).json({ error: 'Students must provide full_name and college_name' });
                }
                await StudentProfile.create({
                    user_id: user.id,
                    full_name,
                    college_name,
                    preferred_areas: []
                });
            } else if (role === 'employer') {
                if (!business_name || !contact_person || !phone) {
                    return res.status(400).json({ error: 'Employers must provide business_name, contact_person, and phone' });
                }
                await EmployerProfile.create({
                    user_id: user.id,
                    business_name,
                    contact_person,
                    phone
                });
            }

            // Generate JWT
            const token = jwt.sign(
                { id: user.id, email: user.email, role: user.role },
                process.env.JWT_SECRET,
                { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
            );

            res.status(201).json({
                message: 'Registration successful',
                user: {
                    id: user.id,
                    email: user.email,
                    role: user.role,
                    is_active: user.is_active
                },
                token
            });
        } catch (error) {
            next(error);
        }
    },

    async login(req, res, next) {
        try {
            const { email, password } = req.body;

            // Validation
            const missing = validateRequired(['email', 'password'], req.body);
            if (missing.length > 0) {
                return res.status(400).json({ error: 'Missing required fields', fields: missing });
            }

            // Find user
            const user = await User.findByEmail(email);
            if (!user) {
                return res.status(401).json({ error: 'Invalid credentials' });
            }

            // Check if user is active
            if (!user.is_active) {
                return res.status(403).json({ error: 'Account is deactivated. Please contact support.' });
            }

            // Verify password
            const isValidPassword = await bcrypt.compare(password, user.password_hash);
            if (!isValidPassword) {
                return res.status(401).json({ error: 'Invalid credentials' });
            }

            // Generate JWT
            const token = jwt.sign(
                { id: user.id, email: user.email, role: user.role },
                process.env.JWT_SECRET,
                { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
            );

            res.json({
                message: 'Login successful',
                user: {
                    id: user.id,
                    email: user.email,
                    role: user.role,
                    is_active: user.is_active
                },
                token
            });
        } catch (error) {
            next(error);
        }
    },

    async getProfile(req, res, next) {
        try {
            const user = await User.findById(req.user.id);
            if (!user) {
                return res.status(404).json({ error: 'User not found' });
            }

            let profile = null;
            if (user.role === 'student') {
                profile = await StudentProfile.findByUserId(user.id);
            } else if (user.role === 'employer') {
                profile = await EmployerProfile.findByUserId(user.id);
            }

            res.json({
                user: {
                    id: user.id,
                    email: user.email,
                    role: user.role,
                    is_active: user.is_active,
                    created_at: user.created_at
                },
                profile
            });
        } catch (error) {
            next(error);
        }
    },

    async getMe(req, res, next) {
        return authController.getProfile(req, res, next);
    }
};
