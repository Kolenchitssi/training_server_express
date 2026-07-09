import { Request, Response } from "express";
import { SignOptions } from "jsonwebtoken";

import { createAccessToken } from "../utils/token.ts";

interface MockLoginRequestBody {
  sub?: string;
  email?: string;
  role?: string;
  expiresIn?: string | number;
}

export const mockLogin = (
  req: Request<unknown, unknown, MockLoginRequestBody>,
  res: Response,
) => {
  const { sub, email, role, expiresIn } = req.body;
  // console.log("response", res);
  const normalizedExpiresIn: SignOptions["expiresIn"] | undefined =
    typeof expiresIn === "string" || typeof expiresIn === "number"
      ? (expiresIn as SignOptions["expiresIn"])
      : undefined;

  try {
    const issuedToken = createAccessToken({
      sub: sub ?? "test-user",
      email: email ?? "test.user@example.com",
      role: role ?? "user",
      expiresIn: normalizedExpiresIn,
    });

    res.status(200).json({
      accessToken: issuedToken.token,
      tokenType: "Bearer",
      expiresAt: issuedToken.expiresAt?.toISOString() ?? null,
      expiresInSeconds: issuedToken.expiresInSeconds ?? null,
      payload: {
        sub: sub ?? "test-user",
        email: email ?? "test.user@example.com",
        role: role ?? "user",
      },
    });
  } catch (err) {
    res.status(500).json({
      message:
        "Unable to issue token. Check JWT_SECRET configuration! " +
        (err instanceof Error ? err.message : String(err)),
    });
  }
};
