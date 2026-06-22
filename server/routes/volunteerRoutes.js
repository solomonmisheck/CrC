import Volunteer from '../models/Volunteer.js';
import { buildCrudRouter } from '../utils/crudRouter.js';

export default buildCrudRouter(Volunteer, {
  populate: ['member', 'event', 'assignedBy'],
  searchFields: ['role', 'team'],
  writeRoles: ['admin', 'pastor', 'staff', 'leader'],
});
