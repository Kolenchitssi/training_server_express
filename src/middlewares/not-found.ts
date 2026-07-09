import { RequestHandler } from "express";

const notFound: RequestHandler = (req, res) => {
  res.status(404).json({
    message: "Route not found",
    path: req.originalUrl,
    method: req.method,
  });
};

export default notFound;