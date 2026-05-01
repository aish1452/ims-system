import redis from '../config/redis.js';

export const dashboardCache = {
  async addOrUpdateIncident(workItem) {
    const key = `incident:${workItem.id}`;
    await redis.set(key, JSON.stringify(workItem), 'EX', 300);
  },

  async getAllIncidents() {
    const keys = await redis.keys('incident:*');

    if (keys.length === 0) {
      return []; // let route decide fallback
    }

    const values = await Promise.all(keys.map(k => redis.get(k)));
    return values.map(v => JSON.parse(v));
  }
};