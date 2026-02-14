import { query } from '../config/database.js';

export const Availability = {
    async create({ student_id, date, time_slot }) {
        const text = `
      INSERT INTO availability(student_id, date, time_slot)
      VALUES($1, $2, $3)
      RETURNING *
    `;
        const values = [student_id, date, time_slot];
        const result = await query(text, values);
        return result.rows[0];
    },

    async findByStudentId(student_id) {
        const text = `
      SELECT * FROM availability 
      WHERE student_id = $1 
      ORDER BY date ASC, time_slot ASC
    `;
        const result = await query(text, [student_id]);
        return result.rows;
    },

    async delete(id, student_id) {
        const text = 'DELETE FROM availability WHERE id = $1 AND student_id = $2 RETURNING *';
        const result = await query(text, [id, student_id]);
        return result.rows[0];
    },

    async findByDateAndTimeSlot(student_id, date, time_slot) {
        const text = 'SELECT * FROM availability WHERE student_id = $1 AND date = $2 AND time_slot = $3';
        const result = await query(text, [student_id, date, time_slot]);
        return result.rows[0];
    }
};
