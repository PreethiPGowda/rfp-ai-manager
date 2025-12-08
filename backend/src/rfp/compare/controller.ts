import type { Request, Response, NextFunction } from 'express';
import { rfpComparisonService } from './ai.service';

export const compareRfpProposals = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id: rfpId } = req.params;

    if (!rfpId) {
      return res.status(400).json({
        error: 'BadRequest',
        message: 'RFP id is required',
      });
    }

    const result = await rfpComparisonService(rfpId);

    return res.json(result);
  } catch (err) {
    next(err);
  }
};
