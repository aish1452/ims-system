import { WorkItemState } from './workItemState.js';

export class OpenState extends WorkItemState {
  next() {
    return 'INVESTIGATING';
  }
}