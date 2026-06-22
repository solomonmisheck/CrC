import Family from '../models/Family.js';
import { buildCrudRouter } from '../utils/crudRouter.js';

export default buildCrudRouter(Family, {
  populate: ['headOfHousehold', 'members'],
  searchFields: ['name'],
});
