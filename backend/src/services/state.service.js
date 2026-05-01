const transitions = {
  OPEN: 'INVESTIGATING',
  INVESTIGATING: 'RESOLVED',
  RESOLVED: 'CLOSED',
};

export const stateService = {
  getNextState(currentState) {
    const next = transitions[currentState];

    if (!next) throw new Error('Invalid state');

    return next;
  },
};