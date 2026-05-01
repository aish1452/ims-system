import { WorkItemState } from './workItemState.js';

export class ResolvedState extends WorkItemState {
  next() {
    return 'CLOSED';
  }
}