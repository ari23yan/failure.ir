import morgan from 'morgan';

/**
 * Request logger middleware.
 */
const requestLogger = morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev');

export default requestLogger;
