import { Router } from 'express';
import {
  createRfpFromText,
  listRfps,
  getRfpById,
} from './controller';
import * as rfpInviteController from './invite/controller';
import { compareRfpProposals } from './compare/controller';

export const rfpRouter = Router();

rfpRouter.post('/from-text', createRfpFromText);

rfpRouter.get('/', listRfps);

rfpRouter.get('/:id', getRfpById);

rfpRouter.post('/:id/invites', rfpInviteController.createInvitesForRfp);

rfpRouter.get('/:id/invites', rfpInviteController.listInvitesForRfp);

rfpRouter.post('/:id/send-invites', rfpInviteController.sendInvitesForRfp);

rfpRouter.get('/:id/compare', compareRfpProposals);