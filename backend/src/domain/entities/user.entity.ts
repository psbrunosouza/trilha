export interface UserEntity {
  id: string;
  name: string;
  username: string;
  bio: string | null;
  avatar: string | null;
  banner: string | null;
  email: string;
  passwordHash: string | null;
  googleId: string | null;
  createdAt: Date;
  updatedAt: Date;
}
