import { query } from '../config/database.js';

export const Application = {
    async create({ job_id, student_id }) {
        const text = `
      INSERT INTO applications(job_id, student_id, status)
      VALUES($1, $2, 'pending')
      RETURNING *
    `;
        const values = [job_id, student_id];
        try {
            const result = await query(text, values);
            return result.rows[0];
        } catch (error) {
            // Handle duplicate application error
            if (error.code === '23505') {
                throw new Error('You have already applied to this job');
            }
            throw error;
        }
    },

    async findByStudentId(student_id) {
        const text = `
      SELECT a.*, j.title, j.date, j.time_slot, j.area, j.pay, j.job_type, ep.business_name
      FROM applications a
      JOIN jobs j ON a.job_id = j.id
      JOIN employer_profiles ep ON j.employer_id = ep.id
      WHERE a.student_id = $1
      ORDER BY a.applied_at DESC
    `;
        const result = await query(text, [student_id]);
        return result.rows;
    },

    async findByJobId(job_id) {
        const text = `
      SELECT a.*, sp.full_name, sp.college_name, sp.preferred_areas, u.email
      FROM applications a
      JOIN student_profiles sp ON a.student_id = sp.id
      JOIN users u ON sp.user_id = u.id
      WHERE a.job_id = $1
      ORDER BY a.applied_at ASC
    `;
        const result = await query(text, [job_id]);
        return result.rows;
    },

    async updateStatus(id, job_id, status) {
        const text = `
      UPDATE applications 
      SET status = $1 
      WHERE id = $2 AND job_id = $3
      RETURNING *
    `;
        const result = await query(text, [status, id, job_id]);
        return result.rows[0];
    },

    async getAllForAdmin() {
        const text = `
      SELECT a.*, 
             sp.full_name as student_name, 
             sp.college_name,
             j.title as job_title, 
             j.date, 
             j.area,
             ep.business_name
      FROM applications a
      JOIN student_profiles sp ON a.student_id = sp.id
      JOIN jobs j ON a.job_id = j.id
      JOIN employer_profiles ep ON j.employer_id = ep.id
      ORDER BY a.applied_at DESC
    `;
        const result = await query(text);
        return result.rows;
    },

    async checkDuplicateApplication(job_id, student_id) {
        const text = 'SELECT * FROM applications WHERE job_id = $1 AND student_id = $2';
        const result = await query(text, [job_id, student_id]);
        return result.rows[0];
    }
};
