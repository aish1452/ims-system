import redis from '../config/redis.js';
import { workItemService } from './workitem.service.js';

export const debounceService = {
  async getOrCreateWorkItem(component_id) {
    const key = `debounce:${component_id}`;

    const existing = await redis.get(key);

    if (existing) {
      return Number(existing);
    }

    
    const workItem = await workItemService.createWorkItem(component_id);

    await redis.set(key, workItem.id, 'EX', 10);

    return workItem.id;
  },
};