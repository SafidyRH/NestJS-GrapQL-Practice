import { Injectable } from '@nestjs/common';
import { User } from 'src/users/model/user';
import { UserService } from 'src/users/users.service';
import { JWT_SECRET } from './constants';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(
        private readonly userService: UserService,
        private readonly jwtService: JwtService
    ) {}

    validate(email: string, password: string): User | null {
        const user = this.userService.getUserByEmail(email);

        if(!user) {
            return null;
        }

        const passwordIsValid = password === user.password;

        return passwordIsValid ? user : null
    }

    login(user: User): {access_token: string} {
        const payload = {
            email: user.email,
            sub: user.userId,
        }

        return {
            access_token: this.jwtService.sign(payload)
        }
    }

    async verifyToken(token: string): Promise<User> {
        const decoded = this.jwtService.verify(token, {
            secret: JWT_SECRET
        })

        const user = this.userService.getUserByEmail(decoded.email);

        if(!user) {
            throw new Error('User not found');
        }
        return user;
    }
}
