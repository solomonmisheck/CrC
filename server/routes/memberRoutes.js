import Member from '../models/Member.js';
import { buildCrudRouter } from '../utils/crudRouter.js';

// Members directory: searchable by name/email/phone, families & groups populated.
export default buildCrudRouter(Member, {
  populate: ['family', 'groups'],
  searchFields: ['firstName', 'lastName', 'email', 'phone'],
});
