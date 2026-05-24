import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { AuthResultDto } from './dto/auth-result.dto';
import { LoginInput } from './dto/login.input';
import { SignupInput } from './dto/signup.input';
import { LoginUseCase } from './use-cases/login.use-case';
import { SignupUseCase } from './use-cases/signup.use-case';
import { UserRepository } from '../../domain/repositories/user.repository';

@Injectable()
export class AuthService {
  constructor(
    private readonly signupUseCase: SignupUseCase,
    private readonly loginUseCase: LoginUseCase,
    private readonly jwtService: JwtService,
    private readonly userRepository: UserRepository
  ) {}

  async signup(input: SignupInput): Promise<AuthResultDto> {
    const user = await this.signupUseCase.execute(input);
    return this.buildAuthResult(user.id, user.name, user.username, user.email);
  }

  async login(input: LoginInput): Promise<AuthResultDto> {
    const user = await this.loginUseCase.execute(input);
    return this.buildAuthResult(user.id, user.name, user.username, user.email);
  }

  async loginWithGoogle(profile: { id: string; email: string; name: string }): Promise<AuthResultDto> {
    const existingGoogle = await this.userRepository.findByGoogleId(profile.id);
    if (existingGoogle) {
      return this.buildAuthResult(existingGoogle.id, existingGoogle.name, existingGoogle.username, existingGoogle.email);
    }

    const existingEmail = await this.userRepository.findByEmail(profile.email);
    if (existingEmail) {
      return this.buildAuthResult(existingEmail.id, existingEmail.name, existingEmail.username, existingEmail.email);
    }

    const baseUsername = profile.email.split('@')[0].toLowerCase();
    const user = await this.userRepository.create({
      name: profile.name,
      username: `${baseUsername}-${Date.now().toString().slice(-4)}`,
      email: profile.email,
      googleId: profile.id
    });

    return this.buildAuthResult(user.id, user.name, user.username, user.email);
  }

  private buildAuthResult(id: string, name: string, username: string, email: string): AuthResultDto {
    const accessToken = this.jwtService.sign({ sub: id, email, username });

    return {
      accessToken,
      user: { id, name, username, email }
    };
  }
}
