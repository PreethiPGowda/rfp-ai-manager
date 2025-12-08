import { Router } from 'express';
import { createProposalFromText, listProposalsForRfp } from './controller';

export const proposalRouter = Router();

proposalRouter.post('/from-text', createProposalFromText);

proposalRouter.get('/by-rfp/:rfpId', listProposalsForRfp);
