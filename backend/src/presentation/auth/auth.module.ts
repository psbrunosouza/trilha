import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthService } from '../../application/auth/auth.service';
import { LoginUseCase } from '../../application/auth/use-cases/login.use-case';
import { SignupUseCase } from '../../application/auth/use-cases/signup.use-case';
import { UserRepository } from '../../domain/repositories/user.repository';
import { EnvService } from '../../infrastructure/config/env.service';
import { PrismaUserRepository } from '../../infrastructure/persistence/prisma/prisma-user.repository';
import { GoogleStrategy } from '../../infrastructure/security/strategies/google.strategy';
import { JwtStrategy } from '../../infrastructure/security/strategies/jwt.strategy';
import { AuthController } from './auth.controller';

@Module({
  imports: [
    PassportModule,
    JwtModule.registerAsync({
      inject: [EnvService],
      useFactory: (envService: EnvService) => ({
        secret: envService.jwtSecret,
        signOptions: { expiresIn: envService.jwtExpiresIn as any }
      })
    })
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    SignupUseCase,
    LoginUseCase,
    JwtStrategy,
    GoogleStrategy,
    {
      provide: UserRepository,
      useClass: PrismaUserRepository
    }
  ]
})
export class AuthModule {}
