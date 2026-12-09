import { MessagePattern, Payload } from "@nestjs/microservices";
import { Controller } from "@nestjs/common";
import { randomUUID } from "crypto";

interface GetUserPayload {
    name: string;
};

@Controller("users")
export class UsersController {

    @MessagePattern("get_user")
    getUser(@Payload() data: GetUserPayload) {

        return {
            id: randomUUID(),
            name: data.name
        };

    };

};