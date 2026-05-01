import pkg from 'pg';
const { Pool } = pkg;

const pool = new Pool({
  user: 'ims',
  host: 'localhost',
  database: 'ims_db',
  password: 'ims',
  port: 5433,
});

export const initDB = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS work_items (
      id SERIAL PRIMARY KEY,
      component_id VARCHAR(255),
      status VARCHAR(50),
      start_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      end_time TIMESTAMP,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);
};

export default pool;