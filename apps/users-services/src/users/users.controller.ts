import { EMAIL_QUEUE, SEND_USER_CREATED_EMAIL } from "../email/email.constants.js";
import { MessagePattern, Payload } from "@nestjs/microservices";
import { Controller } from "@nestjs/common";
import { InjectQueue } from "@nestjs/bullmq";
import { randomUUID } from "crypto";
import { Queue } from "bullmq";

interface CreateUserPayload {
    name: string;
    email: string;
};

@Controller("users")
export class UsersController {

    constructor(
        @InjectQueue(EMAIL_QUEUE)
        private readonly emailQueue: Queue
    ) { };

    @MessagePattern("create_user")
    async createUser(@Payload() data: CreateUserPayload) {

        console.log({ message: "User Received On The Users Microservices", data });

        const userId = randomUUID();

        const jobId = randomUUID();

        const user = { id: userId, name: data.name, email: data.email };

        const job = await this.emailQueue.add(SEND_USER_CREATED_EMAIL, user, { jobId });

        console.log({ message: "User Created, Email Job Queued", user, jobId: job.id });

        return { message: "User Created, Email Queued", user, jobId: job.id };

    };

};