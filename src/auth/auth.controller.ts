import {
  Controller, Post, Body, Res, Req,
  UnauthorizedException, Get,
} from '@nestjs/common';
import type { Response } from 'express';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  async register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Post('login')
  async login(
    @Body() dto: LoginDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.authService.login(dto);

    // Set token in HttpOnly cookie instead of returning it
    res.cookie('access_token', result.access_token, {
      httpOnly: true,       // JS cannot read this
      secure: process.env.NODE_ENV === 'production', // HTTPS only in prod
      sameSite: 'strict',   // CSRF protection
      maxAge: 24 * 60 * 60 * 1000, // 1 day in ms
    });

    // Also return it for backwards compatibility with localStorage
    return { access_token: result.access_token, message: 'Login successful' };
  }

  @Post('logout')
  async logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie('access_token');
    return { message: 'Logged out successfully' };
  }

  @Get('test')
  test() {
    return { message: 'Auth route works' };
  }
}