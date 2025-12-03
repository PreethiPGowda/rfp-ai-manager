import { Router } from 'express';
import { rfpRouter } from './../rfp/route';
import { vendorRouter } from './../vendor/route';

export const apiRouter = Router();

apiRouter.use('/rfps', rfpRouter);

apiRouter.use('/vendors', vendorRouter);
