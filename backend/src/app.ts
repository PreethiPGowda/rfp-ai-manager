import express from 'express';
import cors from 'cors';
import { apiRouter } from './routes';
import { errorHandler } from './common/middleware/errorHandler';

export const createApp = () => {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.use('/api/v1', apiRouter);

  app.use(errorHandler);

  return app;
};
