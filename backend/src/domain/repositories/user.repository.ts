import { UserEntity } from '../entities/user.entity';

export interface CreateUserData {
  name: string;
  username: string;
  email: string;
  passwordHash?: string;
  googleId?: string;
}

export abstract class UserRepository {
  abstract findByEmail(email: string): Promise<UserEntity | null>;
  abstract findByGoogleId(googleId: string): Promise<UserEntity | null>;
  abstract findById(id: string): Promise<UserEntity | null>;
  abstract create(data: CreateUserData): Promise<UserEntity>;
}
