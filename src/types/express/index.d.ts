import type { AuthTokenPayload } from "../../utils/token.ts";

declare global {
  namespace Express {
    interface Request {
      auth?: {
        token: string;
        payload?: AuthTokenPayload;
        expiresAt?: Date;
        expiresInSeconds?: number;
      };
    }
  }
}

export {};
