import { Args, Mutation, Query, Resolver } from "@nestjs/graphql";
import { User } from "./model/user";
import { UserService } from "./users.service";
import { GetUserAgrs } from "./dto/args/get-user.args";
import { GetUsersAgrs } from "./dto/args/get-users.args";
import { CreateUserInput } from "./dto/input/create-user.input";
import { UpdateUserInput } from "./dto/input/update-user.input";
import { DeleteUserInput } from "./dto/input/delete-user.input";
import { UseGuards } from "@nestjs/common";
import { GqlAuthGuard } from "src/auth/guards/gql-auth.guard";
import { CurrentUser } from "src/auth/current-user.decorator";

@Resolver(()=> User)
export class UsersResolver {

    constructor(
        private readonly userService: UserService
    ) {}

    @Query(() => User, { name: 'user', nullable: true })
    @UseGuards(GqlAuthGuard)
    getUser(@CurrentUser() user: User, @Args() getUserArgs: GetUserAgrs): User {
        //console.log(user);
        return this.userService.getUser(getUserArgs) ;
    }

    @Query(()=> [User], {name: 'users', nullable: 'items'})
    getUsers(@Args() getUsersArgs: GetUsersAgrs) {
        return this.userService.getUsers(getUsersArgs);
    }


    @Mutation(()=> User)
    createUser(@Args('createUserData') createUserData: CreateUserInput): User {
        return this.userService.createUser(createUserData)
    }


    @Mutation(()=> User)
    updateUser(@Args('updateUserData') updateUserData: UpdateUserInput): User {
        return this.userService.updateUser(updateUserData);
    }


    @Mutation(()=> User)
    deleteUser(@Args('deleteUserData') deleteUserData: DeleteUserInput): User {
        return this.userService.deleteUser(deleteUserData)
    }
}