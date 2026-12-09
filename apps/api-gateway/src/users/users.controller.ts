import { Body, Controller, Inject, Post } from "@nestjs/common";
import { MICROSERVICES_CLIENTS } from "../constants.js";
import { ClientProxy } from "@nestjs/microservices";
import { timeout } from "rxjs";

@Controller("users")
export class UsersController {

    constructor(
        @Inject(MICROSERVICES_CLIENTS.USERS_SERVICE)
        private usersServiceClient: ClientProxy
    ) { };

    @Post()
    createUser(@Body() user: { name: string; email: string }) {

        return this.usersServiceClient.send("create_user", user).pipe(timeout(10000));

    };

};