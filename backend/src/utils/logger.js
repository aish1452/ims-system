export const logger = {
  info(message, data = {}) {
    console.log(JSON.stringify({
      level: 'INFO',
      message,
      ...data,
      time: new Date().toISOString()
    }));
  },

  error(message, error = {}) {
    console.error(JSON.stringify({
      level: 'ERROR',
      message,
      error,
      time: new Date().toISOString()
    }));
  }
};