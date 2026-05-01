export class WorkItemState {
  next() {
    throw new Error('Transition not allowed');
  }
}