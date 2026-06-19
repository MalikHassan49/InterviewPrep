import { ApiError } from "../utils/ApiError.js";

export const validate = (schema) => {
  console.log("Validate Hit");
  return (req, res, next) => {
    console.log("body:", req.body);
    const result = schema.safeParse(req.body);
    console.log("Result: ", result);

    if (!result.success) {
      const errors = result.error.errors.map(
        (err) => err.message
      );
      return next(
        new ApiError(
          400,
          "validation failed",
          errors
        )
      )
    }
    console.log("Validate Passed");
    req.body = result.data;
    next();
  }
}