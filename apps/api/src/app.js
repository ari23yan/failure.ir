import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import env from './config/env.js';
import { apiLimiter } from './middleware/rateLimit.js';
import { errorHandler } from './middleware/errorHandler.js';
import requestLogger from './utils/logger.js';
import failuresRouter from './routes/failures.js';
import adminRouter from './routes/admin.js';
import categoriesRouter from './routes/categories.js';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './config/swagger.js';

const app = express();

// Security middleware
app.use(helmet());
app.use(
  cors({
    origin: env.CORS_ORIGIN.split(',').map((origin) => origin.trim()).filter(Boolean),
    credentials: true,
  })
);

console.log('[swagger] spec:', {
  openapi: swaggerSpec.openapi,
  paths: Object.keys(swaggerSpec.paths || {}),
});
// Body parsing
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: true, limit: '100kb' }));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Logging
app.use(requestLogger);

// Rate limiting
app.use('/api', apiLimiter);

// Routes
app.use('/api/failures', failuresRouter);
app.use('/api/categories', categoriesRouter);
app.use('/api/admin', adminRouter);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ ok: true, timestamp: new Date().toISOString() });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ ok: false, error: 'Not found' });
});

// Error handler
app.use(errorHandler);

export default app;
