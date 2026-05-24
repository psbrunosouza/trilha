import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { AuthService } from '../../application/auth/auth.service';
import { LoginRequest } from './dto/login.request';
import { SignupRequest } from './dto/signup.request';
import { JwtAuthGuard } from './jwt-auth.guard';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  @ApiOperation({ summary: 'Cria conta local com email e senha' })
  signup(@Body() body: SignupRequest) {
    return this.authService.signup(body);
  }

  @Post('login')
  @ApiOperation({ summary: 'Login local com email e senha' })
  login(@Body() body: LoginRequest) {
    return this.authService.login(body);
  }

  @Get('google')
  @UseGuards(AuthGuard('google'))
  @ApiOperation({ summary: 'Inicia login com Google OAuth2' })
  googleLogin(): void {}

  @Get('google/callback')
  @UseGuards(AuthGuard('google'))
  @ApiOperation({ summary: 'Callback OAuth2 do Google' })
  googleCallback(@Req() req: { user: { id: string; email: string; name: string } }) {
    return this.authService.loginWithGoogle(req.user);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Dados do usuário autenticado' })
  me(@Req() req: { user: { sub: string; email: string; username: string } }) {
    return req.user;
  }
}
