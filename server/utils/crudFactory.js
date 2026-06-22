import asyncHandler from 'express-async-handler';

/**
 * Generic CRUD controller factory.
 * Produces standard list/get/create/update/delete handlers for a Mongoose model,
 * so each module's controller only needs to declare model-specific options.
 *
 * @param {import('mongoose').Model} Model    The Mongoose model.
 * @param {object} [options]
 * @param {string[]} [options.populate]        Paths to populate on reads.
 * @param {string[]} [options.searchFields]    Fields to match against ?search=.
 */
export const createCrudController = (Model, options = {}) => {
  const { populate = [], searchFields = [] } = options;

  const applyPopulate = (query) => {
    populate.forEach((path) => query.populate(path));
    return query;
  };

  // GET /  — list with optional ?search=, ?page=, ?limit= and field filters
  const list = asyncHandler(async (req, res) => {
    const { search, page = 1, limit = 100, sort = '-createdAt', ...filters } = req.query;

    const query = {};

    // Text search across configured fields
    if (search && searchFields.length) {
      query.$or = searchFields.map((field) => ({
        [field]: { $regex: search, $options: 'i' },
      }));
    }

    // Pass-through equality filters (e.g. ?fund=tithe)
    Object.keys(filters).forEach((key) => {
      query[key] = filters[key];
    });

    const skip = (Number(page) - 1) * Number(limit);
    const dbQuery = Model.find(query).sort(sort).skip(skip).limit(Number(limit));
    applyPopulate(dbQuery);

    const [data, total] = await Promise.all([
      dbQuery,
      Model.countDocuments(query),
    ]);

    res.json({ data, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
  });

  // GET /:id
  const getOne = asyncHandler(async (req, res) => {
    const query = Model.findById(req.params.id);
    applyPopulate(query);
    const doc = await query;
    if (!doc) {
      res.status(404);
      throw new Error(`${Model.modelName} not found`);
    }
    res.json(doc);
  });

  // POST /
  const create = asyncHandler(async (req, res) => {
    const doc = await Model.create(req.body);
    res.status(201).json(doc);
  });

  // PUT /:id
  const update = asyncHandler(async (req, res) => {
    const doc = await Model.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!doc) {
      res.status(404);
      throw new Error(`${Model.modelName} not found`);
    }
    res.json(doc);
  });

  // DELETE /:id
  const remove = asyncHandler(async (req, res) => {
    const doc = await Model.findByIdAndDelete(req.params.id);
    if (!doc) {
      res.status(404);
      throw new Error(`${Model.modelName} not found`);
    }
    res.json({ message: `${Model.modelName} removed` });
  });

  return { list, getOne, create, update, remove };
};
