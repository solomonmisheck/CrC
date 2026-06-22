import ChildCheckin from '../models/ChildCheckin.js';
import { buildCrudRouter } from '../utils/crudRouter.js';

export default buildCrudRouter(ChildCheckin, {
  populate: ['child', 'guardian', 'event'],
  searchFields: ['guardianName', 'classroom', 'securityCode'],
});
