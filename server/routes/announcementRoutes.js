import Announcement from '../models/Announcement.js';
import { buildCrudRouter } from '../utils/crudRouter.js';

export default buildCrudRouter(Announcement, {
  populate: ['author', 'group'],
  searchFields: ['title', 'body'],
  writeRoles: ['admin', 'pastor', 'staff', 'leader'],
});
