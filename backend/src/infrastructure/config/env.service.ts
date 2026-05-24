import { Injectable } from '@nestjs/common';

@Injectable()
export class EnvService {
  get port(): number {
    return Number(process.env.PORT ?? 3000);
  }

  get jwtSecret(): string {
    return process.env.JWT_SECRET ?? 'change-me';
  }

  get jwtExpiresIn(): string {
    return process.env.JWT_EXPIRES_IN ?? '1d';
  }

  get googleClientId(): string {
    return process.env.GOOGLE_CLIENT_ID ?? '';
  }

  get googleClientSecret(): string {
    return process.env.GOOGLE_CLIENT_SECRET ?? '';
  }

  get googleCallbackUrl(): string {
    return process.env.GOOGLE_CALLBACK_URL ?? 'http://localhost:3000/api/v1/auth/google/callback';
  }
}
