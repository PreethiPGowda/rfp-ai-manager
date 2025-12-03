import { Router } from 'express';

export const vendorRouter = Router();

vendorRouter.get('/', (_req, res) => {
  res.json({ message: 'List of vendors' });
});
