import { WorkItemState } from './workItemState.js';

export class ClosedState extends WorkItemState {
  next() {
    throw new Error('Already CLOSED');
  }
}