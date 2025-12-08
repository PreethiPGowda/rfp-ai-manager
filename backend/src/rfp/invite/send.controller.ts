import type { Request, Response, NextFunction } from 'express';
import { rfpInviteService } from './service';

export const sendInvitesForRfp = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id: rfpId } = req.params;

    const result = await rfpInviteService.sendInvitesForRfp(rfpId);

    return res.json({
      message: 'Invites processed (emails sent where possible)',
      ...result,
    });
  } catch (err) {
    next(err);
  }
};
