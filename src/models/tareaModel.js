const pool = require('../config/db');

const TareaModel = {
    async create({ titulo, descripcion, prioridad, estado, usuario_asignado }) {
        const query = `
            INSERT INTO tareas (titulo, descripcion, prioridad, estado, usuario_asignado)
            VALUES ($1, $2, $3, $4, $5) RETURNING *;
        `;
        const values = [titulo, descripcion, prioridad, estado, usuario_asignado];
        const { rows } = await pool.query(query, values);
        return rows[0];
    },

    async findAll(filtros) {
        let query = 'SELECT * FROM tareas WHERE 1=1';
        const values = [];
        let counter = 1;

        if (filtros.usuario_asignado) {
            query += ` AND usuario_asignado = $${counter}`;
            values.push(filtros.usuario_asignado);
            counter++;
        }
        if (filtros.estado) {
            query += ` AND estado = $${counter}`;
            values.push(filtros.estado);
            counter++;
        }
        if (filtros.prioridad) {
            query += ` AND prioridad = $${counter}`;
            values.push(filtros.prioridad);
            counter++;
        }

        const { rows } = await pool.query(query, values);
        return rows;
    },

    async findById(id) {
        const { rows } = await pool.query('SELECT * FROM tareas WHERE id = $1', [id]);
        return rows[0];
    },

    async update(id, campos) {
        const keys = Object.keys(campos);
        if (keys.length === 0) return null;

        const setQuery = keys.map((key, index) => `${key} = $${index + 1}`).join(', ');
        const values = Object.values(campos);
        values.push(id);

        const query = `UPDATE tareas SET ${setQuery} WHERE id = $${values.length} RETURNING *;`;
        const { rows } = await pool.query(query, values);
        return rows[0];
    },

    async delete(id) {
        const { rowCount } = await pool.query('DELETE FROM tareas WHERE id = $1', [id]);
        return rowCount > 0;
    }
};

module.exports = TareaModel;