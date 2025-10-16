import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UserRole } from 'src/user/user.model';
import { UserService } from 'src/user/user.service';
@Injectable()
export class AuthService {
    constructor(private readonly userservice: UserService,
        private readonly jwtService: JwtService) { }
    async register(email: string, password: string, name: string, role: UserRole) {
        const hashedPassword = await bcrypt.hash(password, 10);
        return this.userservice.createUser(email, hashedPassword, name, role);
    }
    async login(email: string, password: string, name: string, role: UserRole) {
        const user = await this.userservice.getUserByEmail(email);
        if (!user) throw new UnauthorizedException('Invalid email or password');
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) throw new UnauthorizedException('Invalid email or password');
        const payload = { sub: user.id, email: user.email, role: user.role }
        const token = this.jwtService.sign(payload);
        return { token };
    }
    async Validateuser(payload: { sub: number, email: string }): Promise<any> {
        return this.userservice.getUserById(payload.sub);
    }
}
