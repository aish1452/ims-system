import { WorkItemState } from './workItemState.js';

export class InvestigatingState extends WorkItemState {
  next() {
    return 'RESOLVED';
  }
}