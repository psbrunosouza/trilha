import { BadRequestException, Injectable } from '@nestjs/common';
import { hash } from 'bcrypt';
import { SignupInput } from '../dto/signup.input';
import { UserRepository } from '../../../domain/repositories/user.repository';

@Injectable()
export class SignupUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(input: SignupInput) {
    const existing = await this.userRepository.findByEmail(input.email);
    if (existing) {
      throw new BadRequestException('Email já cadastrado');
    }

    const passwordHash = await hash(input.password, 10);

    return this.userRepository.create({
      name: input.name,
      username: input.username,
      email: input.email,
      passwordHash
    });
  }
}
