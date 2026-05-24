import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Profile, Strategy } from 'passport-google-oauth20';
import { EnvService } from '../../config/env.service';

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
  constructor(envService: EnvService) {
    super({
      clientID: envService.googleClientId || 'dev-google-client-id',
      clientSecret: envService.googleClientSecret || 'dev-google-client-secret',
      callbackURL: envService.googleCallbackUrl,
      scope: ['email', 'profile']
    });
  }

  validate(_accessToken: string, _refreshToken: string, profile: Profile) {
    const email = profile.emails?.[0]?.value;
    if (!email) {
      return null;
    }

    return {
      id: profile.id,
      email,
      name: profile.displayName
    };
  }
}
