import { Injectable, UnauthorizedException } from '@nestjs/common';
import { compare } from 'bcrypt';
import { LoginInput } from '../dto/login.input';
import { UserRepository } from '../../../domain/repositories/user.repository';

@Injectable()
export class LoginUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(input: LoginInput) {
    const user = await this.userRepository.findByEmail(input.email);

    if (!user?.passwordHash) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    const validPassword = await compare(input.password, user.passwordHash);
    if (!validPassword) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    return user;
  }
}
