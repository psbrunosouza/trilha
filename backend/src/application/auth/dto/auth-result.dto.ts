export interface AuthResultDto {
  accessToken: string;
  user: {
    id: string;
    name: string;
    username: string;
    email: string;
  };
}
