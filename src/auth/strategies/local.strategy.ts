import { Injectable, UnauthorizedException } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import { AuthService } from "../auth.service";
import { User } from "src/users/model/user";
import { JWT_SECRET } from "../constants";

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
    constructor(
        private readonly authService: AuthService
    ) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: JWT_SECRET,
            passReqToCallback: true
        });
        
    }
    
    validate(email:string, password: string): User {
        const user = this.authService.validate(email, password);

        if(!user) {
            throw new UnauthorizedException();
        }
        return user
    }
}