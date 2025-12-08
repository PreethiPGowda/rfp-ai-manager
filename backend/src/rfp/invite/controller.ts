import type { Request, Response, NextFunction } from 'express';
import { rfpInviteService } from './service';

export const createInvitesForRfp = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id: rfpId } = req.params;
    const { vendorIds } = req.body;

    if (!Array.isArray(vendorIds) || vendorIds.length === 0) {
      return res.status(400).json({
        error: 'BadRequest',
        message: 'vendorIds must be a non-empty array of vendor IDs',
      });
    }

    const invites = await rfpInviteService.createInvitesForRfp({
      rfpId,
      vendorIds,
    });

    return res.status(201).json(invites);
  } catch (err) {
    next(err);
  }
};

export const listInvitesForRfp = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id: rfpId } = req.params;

    const invites = await rfpInviteService.listInvitesForRfp(rfpId);

    return res.json(invites);
  } catch (err) {
    next(err);
  }
};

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
