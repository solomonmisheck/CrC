import Attendance from '../models/Attendance.js';
import { buildCrudRouter } from '../utils/crudRouter.js';

export default buildCrudRouter(Attendance, {
  populate: ['event', 'recordedBy'],
  searchFields: ['serviceName'],
});
