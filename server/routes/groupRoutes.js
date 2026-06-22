import Group from '../models/Group.js';
import { buildCrudRouter } from '../utils/crudRouter.js';

export default buildCrudRouter(Group, {
  populate: ['leader', 'members'],
  searchFields: ['name', 'description'],
  writeRoles: ['admin', 'pastor', 'staff', 'leader'],
});
