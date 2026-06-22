import Event from '../models/Event.js';
import { buildCrudRouter } from '../utils/crudRouter.js';

export default buildCrudRouter(Event, {
  populate: ['organizer', 'group'],
  searchFields: ['title', 'description', 'location'],
});
