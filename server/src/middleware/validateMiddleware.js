import { ApiError } from '../utils/ApiError.js';

export const validate = (validatorFn) => (req, res, next) => {
  const errors = validatorFn(req.body);
  if (errors.length > 0) {
    return next(new ApiError(400, errors[0].message, errors));
  }
  return next();
};
