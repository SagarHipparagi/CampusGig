import { query } from '../config/database.js';

export const User = {
    async create({ email, password_hash, role }) {
        const text = `
      INSERT INTO users(email, password_hash, role, is_active)
      VALUES($1, $2, $3, true)
      RETURNING id, email, role, is_active, created_at
    `;
        const values = [email, password_hash, role];
        const result = await query(text, values);
        return result.rows[0];
    },

    async findByEmail(email) {
        const text = 'SELECT * FROM users WHERE email = $1';
        const result = await query(text, [email]);
        return result.rows[0];
    },

    async findById(id) {
        const text = 'SELECT id, email, role, is_active, created_at FROM users WHERE id = $1';
        const result = await query(text, [id]);
        return result.rows[0];
    },

    async updateActiveStatus(id, is_active) {
        const text = 'UPDATE users SET is_active = $1 WHERE id = $2 RETURNING id, email, role, is_active';
        const result = await query(text, [is_active, id]);
        return result.rows[0];
    },

    async findAll() {
        const text = `
      SELECT id, email, role, is_active, created_at 
      FROM users 
      ORDER BY created_at DESC
    `;
        const result = await query(text);
        return result.rows;
    }
};
