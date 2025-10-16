import { Body, Controller, Post } from '@nestjs/common';
import { UserRole } from 'src/user/user.model';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }
    @Post('register')
    async register(@Body() body: { email: string, password: string, name: string, role: UserRole }) {
        return this.authService.register(body.email, body.password, body.name,
            body.role
        );
    }

    @Post('login')
    async login(@Body() body: { email: string, password: string, name: string, role: UserRole }) {
        return this.authService.login(body.email, body.password, body.name, body.role);
    }
}
