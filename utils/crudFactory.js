const normalizeSort = (sortBy, sortOrder, fallback = { createdAt: -1 }) => {
  const safeSortBy = sortBy || Object.keys(fallback)[0];
  const safeSortOrder = sortOrder === "asc" ? 1 : -1;

  if (fallback && typeof fallback === "object") {
    const fallbackKey = Object.keys(fallback)[0];
    const fallbackValue = fallback[fallbackKey];

    return { [safeSortBy]: safeSortOrder, [fallbackKey]: fallbackValue };
  }

  return { [safeSortBy]: safeSortOrder };
};

const buildFilter = (query = {}, options = {}) => {
  const {
    searchFields = [],
    defaultFilter = {},
    deletedField = "isDeleted",
    deletedValue = false,
  } = options;

  const filter = { ...defaultFilter };
  const {
    search,
    role,
    email,
    name,
    phone,
    createdFrom,
    createdTo,
    includeDeleted,
  } = query;

  if (includeDeleted !== "true") {
    filter[deletedField] = { $ne: true };
  }

  if (search && searchFields.length) {
    const regex = new RegExp(search, "i");
    filter.$or = searchFields.map((field) => ({ [field]: regex }));
  }

  if (role) {
    filter.role = role;
  }

  if (name) {
    filter.name = new RegExp(name, "i");
  }

  if (email) {
    filter.email = new RegExp(email, "i");
  }

  if (phone) {
    filter.phone = new RegExp(phone, "i");
  }

  if (createdFrom || createdTo) {
    filter.createdAt = {};

    if (createdFrom) {
      filter.createdAt.$gte = new Date(createdFrom);
    }

    if (createdTo) {
      filter.createdAt.$lte = new Date(createdTo);
    }
  }

  return filter;
};

export const createCrudController = (Model, options = {}) => {
  const {
    resourceName = "Item",
    selectFields = "",
    searchFields = [],
    defaultSort = { createdAt: -1 },
    deletedField = "isDeleted",
    deletedAtField = "deletedAt",
    requiredFields = [],
    transformPayload = (payload) => payload,
  } = options;

  const getAll = async (req, res) => {
    try {
      const page = Math.max(1, parseInt(req.query.page, 10) || 1);
      const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 10));
      const skip = (page - 1) * limit;
      const sort = normalizeSort(req.query.sortBy, req.query.sortOrder, defaultSort);
      const filter = buildFilter(req.query, { searchFields, defaultFilter: {} });

      const [items, total] = await Promise.all([
        Model.find(filter, selectFields).sort(sort).skip(skip).limit(limit),
        Model.countDocuments(filter),
      ]);

      res.status(200).json({
        success: true,
        message: `${resourceName} retrieved successfully.`,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        items,
      });
    } catch (error) {
      console.error(`Error fetching ${resourceName.toLowerCase()}s:`, error.message);
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  };

  const getById = async (req, res) => {
    try {
      const item = await Model.findById(req.params.id, selectFields);

      if (!item) {
        return res.status(404).json({ success: false, message: `${resourceName} not found.` });
      }

      res.status(200).json({ success: true, message: `${resourceName} retrieved successfully.`, item });
    } catch (error) {
      console.error(`Error fetching ${resourceName.toLowerCase()}:`, error.message);
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  };

  const create = async (req, res) => {
    try {
      const payload = await Promise.resolve(transformPayload(req.body, req));

      if (requiredFields.length) {
        const missingFields = requiredFields.filter((field) => {
          const value = payload?.[field];
          return value === undefined || value === null || (typeof value === "string" && value.trim() === "");
        });

        if (missingFields.length) {
          return res.status(400).json({
            success: false,
            message: `Missing required fields: ${missingFields.join(", ")}`,
          });
        }
      }

      const item = await Model.create(payload);
      res.status(201).json({ success: true, message: `${resourceName} created successfully.`, item });
    } catch (error) {
      console.error(`Error creating ${resourceName.toLowerCase()}:`, error.message);
      res.status(500).json({ success: false, message: error.message || "Internal server error" });
    }
  };

  const update = async (req, res) => {
    try {
      const item = await Model.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      });

      if (!item) {
        return res.status(404).json({ success: false, message: `${resourceName} not found.` });
      }

      res.status(200).json({ success: true, message: `${resourceName} updated successfully.`, item });
    } catch (error) {
      console.error(`Error updating ${resourceName.toLowerCase()}:`, error.message);
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  };

  const softDelete = async (req, res) => {
    try {
      const item = await Model.findByIdAndUpdate(
        req.params.id,
        {
          [deletedField]: true,
          [deletedAtField]: new Date(),
        },
        { new: true, runValidators: true }
      );

      if (!item) {
        return res.status(404).json({ success: false, message: `${resourceName} not found.` });
      }

      res.status(200).json({ success: true, message: `${resourceName} soft deleted successfully.`, item });
    } catch (error) {
      console.error(`Error deleting ${resourceName.toLowerCase()}:`, error.message);
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  };

  const restore = async (req, res) => {
    try {
      const item = await Model.findByIdAndUpdate(
        req.params.id,
        {
          [deletedField]: false,
          [deletedAtField]: null,
        },
        { new: true, runValidators: true }
      );

      if (!item) {
        return res.status(404).json({ success: false, message: `${resourceName} not found.` });
      }

      res.status(200).json({ success: true, message: `${resourceName} restored successfully.`, item });
    } catch (error) {
      console.error(`Error restoring ${resourceName.toLowerCase()}:`, error.message);
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  };

  const permanentDelete = async (req, res) => {
    try {
      const item = await Model.findByIdAndDelete(req.params.id);

      if (!item) {
        return res.status(404).json({ success: false, message: `${resourceName} not found.` });
      }

      res.status(200).json({ success: true, message: `${resourceName} permanently deleted successfully.` });
    } catch (error) {
      console.error(`Error permanently deleting ${resourceName.toLowerCase()}:`, error.message);
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  };

  return {
    getAll,
    getById,
    create,
    update,
    softDelete,
    restore,
    permanentDelete,
  };
};
