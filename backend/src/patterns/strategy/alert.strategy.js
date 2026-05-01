

export const alertStrategies = {
  critical: (data) => {
    console.log(' P0 ALERT:', data.component_id);
  },

  high: (data) => {
    console.log(' P1 ALERT:', data.component_id);
  },

  low: (data) => {
    console.log(' P3 ALERT:', data.component_id);
  }
};