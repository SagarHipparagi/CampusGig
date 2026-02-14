import { query } from '../config/database.js';

export const StudentProfile = {
    async create({ user_id, full_name, college_name, preferred_areas }) {
        const text = `
      INSERT INTO student_profiles(user_id, full_name, college_name, preferred_areas)
      VALUES($1, $2, $3, $4)
      RETURNING *
    `;
        const values = [user_id, full_name, college_name, preferred_areas];
        const result = await query(text, values);
        return result.rows[0];
    },

    async findByUserId(user_id) {
        const text = 'SELECT * FROM student_profiles WHERE user_id = $1';
        const result = await query(text, [user_id]);
        return result.rows[0];
    },

    async update({ user_id, full_name, college_name, preferred_areas }) {
        const text = `
      UPDATE student_profiles 
      SET full_name = $2, college_name = $3, preferred_areas = $4, updated_at = CURRENT_TIMESTAMP
      WHERE user_id = $1
      RETURNING *
    `;
        const values = [user_id, full_name, college_name, preferred_areas];
        const result = await query(text, values);
        return result.rows[0];
    },

    async findById(id) {
        const text = 'SELECT * FROM student_profiles WHERE id = $1';
        const result = await query(text, [id]);
        return result.rows[0];
    }
};
