/**
 * Simple, robust structured logger for the application.
 * Formats messages with ISO timestamps and appropriate log levels.
 */
export const logger = {
  info: (message: string, meta?: any): void => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] [INFO]: ${message}`, meta ? JSON.stringify(meta) : '');
  },

  debug: (message: string, meta?: any): void => {
    // Enable debug logs if NODE_ENV is set to development or explicitly allowed
    if (process.env.NODE_ENV === 'development' || process.env.DEBUG) {
      const timestamp = new Date().toISOString();
      console.debug(`[${timestamp}] [DEBUG]: ${message}`, meta ? JSON.stringify(meta) : '');
    }
  },

  error: (message: string, error?: any): void => {
    const timestamp = new Date().toISOString();
    console.error(`[${timestamp}] [ERROR]: ${message}`, error ? (error.stack || error.message || error) : '');
  },
};