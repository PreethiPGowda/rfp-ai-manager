import type { Request, Response, NextFunction } from 'express';
import { proposalService } from './service';

export const createProposalFromText = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { rfpId, vendorId, rawText } = req.body;

    if (!rfpId || typeof rfpId !== 'string') {
      return res.status(400).json({
        error: 'BadRequest',
        message: 'rfpId is required and must be a string',
      });
    }

    if (!vendorId || typeof vendorId !== 'string') {
      return res.status(400).json({
        error: 'BadRequest',
        message: 'vendorId is required and must be a string',
      });
    }

    if (!rawText || typeof rawText !== 'string') {
      return res.status(400).json({
        error: 'BadRequest',
        message: 'rawText is required and must be a string',
      });
    }

    const proposal = await proposalService.createFromText({
      rfpId,
      vendorId,
      rawText,
    });

    return res.status(201).json(proposal);
  } catch (err) {
    next(err);
  }
};

export const listProposalsForRfp = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { rfpId } = req.params;

    const proposals = await proposalService.listByRfp(rfpId);

    return res.json(proposals);
  } catch (err) {
    next(err);
  }
};
