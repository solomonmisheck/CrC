import Sermon from '../models/Sermon.js';
import { buildCrudRouter } from '../utils/crudRouter.js';

export default buildCrudRouter(Sermon, {
  searchFields: ['title', 'speaker', 'series', 'scripture', 'tags'],
});
