import {v4 as uuidv4} from 'uuid'
import { Injectable } from "@nestjs/common";
import { User } from "./model/user";
import { CreateUserInput } from "./dto/input/create-user.input";
import { UpdateUserInput } from './dto/input/update-user.input';
import { GetUserAgrs } from './dto/args/get-user.args';
import { GetUsersAgrs } from './dto/args/get-users.args';
import { DeleteUserInput } from './dto/input/delete-user.input';


@Injectable()
export class UserService {
    private readonly users: User[] = []

    public createUser(createUserData: CreateUserInput): User {
        const user: User = {
            userId: uuidv4(),
            ...createUserData
        }

        this.users.push(user);

        return user;
    }

    public updateUser(updateUserData: UpdateUserInput): User {
        const user = this.users.find(user => user.userId === updateUserData.userId);

        Object.assign(user!, updateUserData);

        return user!;
    }

    public getUser(getUserArgs: GetUserAgrs): User {
        return this.users.find(user => user.userId === getUserArgs.userId)!;
    }

    public getUserByEmail(email: string): User | undefined {
        return this.users.find(user => user.email === email);
    }

    public getUsers(getUsersArgs: GetUsersAgrs): User[] {
        return getUsersArgs.userIds.map(userId => this.getUser({ userId }));
    }

    public deleteUser(deleteUserData: DeleteUserInput): User {
        const userIndex = this.users.findIndex(user => user.userId === deleteUserData.userId);

        const user = this.users[userIndex];

        this.users.splice(userIndex);

        return user;
    }
}