import Donation from '../models/Donation.js';
import { buildCrudRouter } from '../utils/crudRouter.js';

// Finance is sensitive — restrict writes to admin/pastor/finance roles.
export default buildCrudRouter(Donation, {
  populate: ['donor', 'recordedBy'],
  searchFields: ['donorName', 'reference', 'note'],
  writeRoles: ['admin', 'pastor', 'finance'],
});
