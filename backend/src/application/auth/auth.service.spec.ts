import { JwtService } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { LoginUseCase } from './use-cases/login.use-case';
import { SignupUseCase } from './use-cases/signup.use-case';
import { UserRepository } from '../../domain/repositories/user.repository';

describe('AuthService', () => {
  it('should return token on signup', async () => {
    const signupUseCase = { execute: jest.fn().mockResolvedValue({ id: 'u1', name: 'Nome', username: 'nome', email: 'n@t.com' }) } as unknown as SignupUseCase;
    const loginUseCase = { execute: jest.fn() } as unknown as LoginUseCase;
    const jwtService = { sign: jest.fn().mockReturnValue('token') } as unknown as JwtService;
    const userRepository = {} as UserRepository;

    const service = new AuthService(signupUseCase, loginUseCase, jwtService, userRepository);
    const result = await service.signup({ name: 'Nome', username: 'nome', email: 'n@t.com', password: '123456' });

    expect(result.accessToken).toBe('token');
    expect(result.user.email).toBe('n@t.com');
  });
});
