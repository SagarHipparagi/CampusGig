import { query } from '../config/database.js';

export const Job = {
    async create({ employer_id, title, date, time_slot, area, pay, workers_required, job_type }) {
        const text = `
      INSERT INTO jobs(employer_id, title, date, time_slot, area, pay, workers_required, job_type, is_closed)
      VALUES($1, $2, $3, $4, $5, $6, $7, $8, false)
      RETURNING *
    `;
        const values = [employer_id, title, date, time_slot, area, pay, workers_required, job_type];
        const result = await query(text, values);
        return result.rows[0];
    },

    async findById(id) {
        const text = `
      SELECT j.*, ep.business_name, ep.contact_person, ep.phone
      FROM jobs j
      LEFT JOIN employer_profiles ep ON j.employer_id = ep.id
      WHERE j.id = $1
    `;
        const result = await query(text, [id]);
        return result.rows[0];
    },

    async findByEmployerId(employer_id) {
        const text = 'SELECT * FROM jobs WHERE employer_id = $1 ORDER BY date DESC, created_at DESC';
        const result = await query(text, [employer_id]);
        return result.rows;
    },

    async findAll(filters = {}) {
        let text = `
      SELECT j.*, ep.business_name
      FROM jobs j
      LEFT JOIN employer_profiles ep ON j.employer_id = ep.id
      WHERE j.is_closed = false
    `;
        const values = [];
        let paramCount = 1;

        if (filters.area) {
            text += ` AND j.area = $${paramCount}`;
            values.push(filters.area);
            paramCount++;
        }

        if (filters.date) {
            text += ` AND j.date = $${paramCount}`;
            values.push(filters.date);
            paramCount++;
        }

        if (filters.time_slot) {
            text += ` AND j.time_slot = $${paramCount}`;
            values.push(filters.time_slot);
            paramCount++;
        }

        text += ' ORDER BY j.date ASC, j.created_at DESC';

        const result = await query(text, values);
        return result.rows;
    },

    async updateClosedStatus(id, employer_id, is_closed) {
        const text = 'UPDATE jobs SET is_closed = $1 WHERE id = $2 AND employer_id = $3 RETURNING *';
        const result = await query(text, [is_closed, id, employer_id]);
        return result.rows[0];
    },

    async getAllForAdmin() {
        const text = `
      SELECT j.*, ep.business_name, ep.contact_person
      FROM jobs j
      LEFT JOIN employer_profiles ep ON j.employer_id = ep.id
      ORDER BY j.created_at DESC
    `;
        const result = await query(text);
        return result.rows;
    }
};
