import { Router } from 'express';

export const rfpRouter = Router();

rfpRouter.get('/', (_req, res) => {
  res.json({ message: 'List of RFPs' });
});
