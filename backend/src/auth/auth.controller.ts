import { Body, Controller, Get, Post, Request, UseGuards } from '@nestjs/common';
import { Role } from '../common/enums/role.enum';
import { JwtAuthGuard } from './jwt-auth.guard';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('signup')
  signup(@Body() payload: any) {
    return this.authService.signup(payload);
  }

  @Post('login')
  login(@Body() payload: any) {
    return this.authService.login(payload.email, payload.password);
  }

  @Post('demo')
  demo(@Body() payload: any) {
    return this.authService.demoLogin(payload.role || Role.ADMIN);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  me(@Request() req) {
    return req.user;
  }
}
