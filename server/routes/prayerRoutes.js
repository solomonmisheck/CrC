import PrayerRequest from '../models/PrayerRequest.js';
import { buildCrudRouter } from '../utils/crudRouter.js';

// Any logged-in member may submit a prayer request, so widen the write roles.
export default buildCrudRouter(PrayerRequest, {
  populate: ['requestedBy', 'assignedTo'],
  searchFields: ['title', 'details', 'requesterName'],
  writeRoles: ['admin', 'pastor', 'staff', 'leader', 'finance', 'member'],
});
