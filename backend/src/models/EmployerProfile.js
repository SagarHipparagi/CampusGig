import { query } from '../config/database.js';

export const EmployerProfile = {
    async create({ user_id, business_name, contact_person, phone }) {
        const text = `
      INSERT INTO employer_profiles(user_id, business_name, contact_person, phone)
      VALUES($1, $2, $3, $4)
      RETURNING *
    `;
        const values = [user_id, business_name, contact_person, phone];
        const result = await query(text, values);
        return result.rows[0];
    },

    async findByUserId(user_id) {
        const text = 'SELECT * FROM employer_profiles WHERE user_id = $1';
        const result = await query(text, [user_id]);
        return result.rows[0];
    },

    async update({ user_id, business_name, contact_person, phone }) {
        const text = `
      UPDATE employer_profiles 
      SET business_name = $2, contact_person = $3, phone = $4
      WHERE user_id = $1
      RETURNING *
    `;
        const values = [user_id, business_name, contact_person, phone];
        const result = await query(text, values);
        return result.rows[0];
    },

    async findById(id) {
        const text = 'SELECT * FROM employer_profiles WHERE id = $1';
        const result = await query(text, [id]);
        return result.rows[0];
    }
};
