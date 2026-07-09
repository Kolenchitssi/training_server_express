import { ErrorRequestHandler } from "express";

interface HttpError extends Error {
  status?: number;
  statusCode?: number;
}

const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  if (res.headersSent) {
    next(err);
    return;
  }

  const typedError = err as HttpError;

  const statusCode =
    typeof typedError.statusCode === "number"
      ? typedError.statusCode
      : typeof typedError.status === "number"
        ? typedError.status
        : 500;

  const safeStatusCode =
    statusCode >= 400 && statusCode <= 599 ? statusCode : 500;

  const message =
    safeStatusCode >= 500
      ? "Internal server error"
      : typedError.message || "Request failed";

  const response: { message: string; path: string; method: string } = {
    message,
    path: req.originalUrl,
    method: req.method,
  };

  if (process.env.NODE_ENV !== "production" && typedError.stack) {
    console.error(typedError.stack);
  }

  res.status(safeStatusCode).json(response);
};

export default errorHandler;
