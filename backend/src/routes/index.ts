import { Router } from 'express';
import { rfpRouter } from '../rfp/routes';
import { vendorRouter } from '../vendor/routes';
import { proposalRouter } from '../proposals/routes';

export const apiRouter = Router();

apiRouter.use('/rfps', rfpRouter);

apiRouter.use('/vendors', vendorRouter);

apiRouter.use('/proposals', proposalRouter);  
