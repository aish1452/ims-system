export const rcaService = {
  validate(rca) {
    return rca && rca.root_cause;
  },
};