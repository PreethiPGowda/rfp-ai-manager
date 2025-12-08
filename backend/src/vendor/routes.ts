import { Router } from 'express';
import * as vendorController from './controller';

export const vendorRouter = Router();

vendorRouter.post('/', vendorController.createVendor);

vendorRouter.get('/', vendorController.listVendors);

vendorRouter.get('/:id', vendorController.getVendorById);

vendorRouter.put('/:id', vendorController.updateVendor);

vendorRouter.delete('/:id', vendorController.deleteVendor);