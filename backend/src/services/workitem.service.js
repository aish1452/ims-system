import pool from '../config/postgres.js';
import redis from '../config/redis.js';

export const workItemService = {
  async processSignal(data) {
    const { component_id } = data;

    
    const existing = await pool.query(
      `SELECT * FROM work_items 
       WHERE component_id = $1 AND status != 'CLOSED'
       ORDER BY id DESC LIMIT 1`,
      [component_id]
    );

    let workItem;

    if (existing.rows.length > 0) {
      workItem = existing.rows[0];
    } else {
      const result = await pool.query(
        `INSERT INTO work_items (component_id, status, created_at, updated_at, start_time)
         VALUES ($1, 'OPEN', NOW(), NOW(), NOW())
         RETURNING *`,
        [component_id]
      );

      workItem = result.rows[0];
    }

    
    await redis.del('dashboard');

    return workItem;
  },

  async updateState(id, rca) {
    const item = await pool.query(
      `SELECT * FROM work_items WHERE id = $1`,
      [id]
    );

    if (!item.rows.length) throw new Error('Work item not found');

    const current = item.rows[0];
    let nextState;

    if (current.status === 'OPEN') nextState = 'INVESTIGATING';
    else if (current.status === 'INVESTIGATING') nextState = 'RESOLVED';
    else if (current.status === 'RESOLVED') {
      if (!rca || !rca.root_cause) {
        throw new Error('RCA required before closing');
      }
      nextState = 'CLOSED';
    } else {
      return current;
    }

    let query;
    let values;

    if (nextState === 'CLOSED') {
      query = `
        UPDATE work_items
        SET status = $1, updated_at = NOW(), end_time = NOW()
        WHERE id = $2
        RETURNING *
      `;
      values = [nextState, id];
    } else {
      query = `
        UPDATE work_items
        SET status = $1, updated_at = NOW()
        WHERE id = $2
        RETURNING *
      `;
      values = [nextState, id];
    }

    const updated = await pool.query(query, values);

    
    await redis.del('dashboard');

    return updated.rows[0];
  }
};