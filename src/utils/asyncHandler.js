//async handler using promises

export const asyncHandler = (requestHandler) => (req, res, next) =>
  Promise.resolve(requestHandler(req, res, next)).catch((err) => next(err));

// export const asyncHandler = (fn) => async (req, res, next) => {
//   try {
//     await fn(req, res, next); // ✅ Properly pass args
//   } catch (error) {
//     next(error); // ✅ Pass to Express error handler middleware
//   }
// };
