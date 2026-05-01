let count = 0;
let history = [];

export const metricsService = {
  increment() {
    count++;
  },

  start() {
    setInterval(() => {
      history.push(count);

      if (history.length > 5) {
        history.shift();
      }

      const avg =
        history.reduce((a, b) => a + b, 0) / history.length;

      console.log(`Signals/sec (avg): ${avg.toFixed(2)}`);

      count = 0;
    }, 1000);
  }
};