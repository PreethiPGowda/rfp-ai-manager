import type { Request, Response, NextFunction } from 'express';
import { vendorService } from './service';

export const createVendor = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name, email, phone, companyName, notes } = req.body;

    if (!name || typeof name !== 'string') {
      return res.status(400).json({
        error: 'BadRequest',
        message: 'name is required and must be a string',
      });
    }

    if (!email || typeof email !== 'string') {
      return res.status(400).json({
        error: 'BadRequest',
        message: 'email is required and must be a string',
      });
    }

    const vendor = await vendorService.createVendor({
      name: name.trim(),
      email: email.trim(),
      phone,
      companyName,
      notes,
    });

    return res.status(201).json(vendor);
  } catch (err) {
    next(err);
  }
};

export const listVendors = async (
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const vendors = await vendorService.listVendors();
    return res.json(vendors);
  } catch (err) {
    next(err);
  }
};

export const getVendorById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    const vendor = await vendorService.getVendorById(id);

    if (!vendor) {
      return res.status(404).json({
        error: 'NotFound',
        message: 'Vendor not found',
      });
    }

    return res.json(vendor);
  } catch (err) {
    next(err);
  }
};

export const updateVendor = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const { name, email, phone, companyName, notes } = req.body;

    const vendor = await vendorService.updateVendor(id, {
      name,
      email,
      phone,
      companyName,
      notes,
    });

    if (!vendor) {
      return res.status(404).json({
        error: 'NotFound',
        message: 'Vendor not found',
      });
    }

    return res.json(vendor);
  } catch (err) {
    next(err);
  }
};

export const deleteVendor = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    const deleted = await vendorService.deleteVendor(id);

    if (!deleted) {
      return res.status(404).json({
        error: 'NotFound',
        message: 'Vendor not found',
      });
    }

    return res.status(204).send();
  } catch (err) {
    next(err);
  }
};
