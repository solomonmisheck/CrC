import express from 'express';
import { createCrudController } from './crudFactory.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

/**
 * Build a standard REST router for a model.
 *
 * @param {import('mongoose').Model} Model
 * @param {object} [opts]
 * @param {string[]} [opts.populate]      Paths to populate on reads.
 * @param {string[]} [opts.searchFields]  Fields searchable via ?search=.
 * @param {string[]} [opts.writeRoles]    Roles allowed to create/update/delete.
 *                                        Defaults to admin/pastor/staff.
 */
export const buildCrudRouter = (Model, opts = {}) => {
  const {
    populate = [],
    searchFields = [],
    writeRoles = ['admin', 'pastor', 'staff'],
  } = opts;

  const ctrl = createCrudController(Model, { populate, searchFields });
  const router = express.Router();

  // Every route requires a valid login.
  router.use(protect);

  router
    .route('/')
    .get(ctrl.list)
    .post(authorize(...writeRoles), ctrl.create);

  router
    .route('/:id')
    .get(ctrl.getOne)
    .put(authorize(...writeRoles), ctrl.update)
    .delete(authorize(...writeRoles), ctrl.remove);

  return router;
};
