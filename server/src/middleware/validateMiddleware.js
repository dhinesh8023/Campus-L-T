const AppError = require('../utils/AppError');

const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    const details = result.error.errors.map((e) => `${e.path.join('.')}: ${e.message}`).join('; ');
    return next(new AppError(`Validation failed: ${details}`, 400));
  }
  req.body = result.data;
  return next();
};

module.exports = validate;
