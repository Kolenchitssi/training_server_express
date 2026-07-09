import { Request, Response, NextFunction } from "express";

import { getBearerToken, validateAccessToken } from "../utils/token.ts";

const auth = (req: Request, res: Response, next: NextFunction): void => {
  const token = getBearerToken(req.headers.authorization);

  if (!token) {
    res.status(401).json({
      message: "Authorization token is missing. Use Bearer <token>",
    });
    return;
  }

  const validationResult = validateAccessToken(token);

  if (validationResult.isConfigError) {
    res.status(500).json({
      message: validationResult.errorMessage,
    });
    return;
  }

  if (!validationResult.isValid) {
    if (validationResult.isExpired) {
      res.status(401).json({
        message: validationResult.errorMessage,
        expiredAt: validationResult.expiresAt?.toISOString() ?? null,
      });
      return;
    }

    res.status(401).json({
      message: validationResult.errorMessage,
    });
    return;
  }

  req.auth = {
    token,
    payload: validationResult.payload,
    expiresAt: validationResult.expiresAt,
    expiresInSeconds: validationResult.expiresInSeconds,
  };

  next();
};

export default auth;
