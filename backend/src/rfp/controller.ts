import { Request, Response, NextFunction } from 'express';
import { rfpService } from './service'; // or rfpService if that's your file
import { DemoUserId } from '../common/utils/constants'; // adjust path if needed

export const createRfpFromText = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { title, description } = req.body;

    if (!description || typeof description !== 'string') {
      return res.status(400).json({
        error: 'BadRequest',
        message: 'description is required and must be a string',
      });
    }

    const finalTitle =
      typeof title === 'string' && title.trim().length > 0
        ? title.trim()
        : 'Untitled RFP';

    const rfp = await rfpService.createFromText({
      title: finalTitle,
      description,
      createdById: DemoUserId,
    });

    return res.status(201).json(rfp);
  } catch (err) {
    next(err);
  }
};

export const listRfps = async (
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    res.json([]);
  } catch (err) {
    next(err);
  }
};

export const getRfpById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    res.json({ id, message: 'RFP details placeholder' });
  } catch (err) {
    next(err);
  }
};
