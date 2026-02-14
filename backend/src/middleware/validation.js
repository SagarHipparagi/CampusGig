export const validate = (schema) => {
    return (req, res, next) => {
        const { error, value } = schema.validate(req.body, {
            abortEarly: false,
            stripUnknown: true
        });

        if (error) {
            const errors = error.details.map(detail => ({
                field: detail.path.join('.'),
                message: detail.message
            }));
            return res.status(400).json({ error: 'Validation failed', details: errors });
        }

        req.body = value;
        next();
    };
};

// Simple validation helpers without external dependencies
export const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

export const validateRequired = (fields, body) => {
    const missing = [];
    for (const field of fields) {
        if (!body[field]) {
            missing.push(field);
        }
    }
    return missing;
};

export const validateRole = (role) => {
    return ['student', 'employer', 'admin'].includes(role);
};

export const validateTimeSlot = (timeSlot) => {
    return ['morning', 'afternoon', 'evening'].includes(timeSlot);
};

export const validateArea = (area) => {
    const validAreas = ['Whitefield', 'HSR Layout', 'Koramangala', 'Electronic City', 'Yelahanka'];
    return validAreas.includes(area);
};

export const validateApplicationStatus = (status) => {
    return ['pending', 'selected', 'rejected'].includes(status);
};
