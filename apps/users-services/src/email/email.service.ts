import { userCreatedTemplate } from "./email.template.js";
import { Injectable, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { Resend } from "resend";

@Injectable()
export class EmailService {

    private readonly resend: Resend;

    constructor(private readonly configService: ConfigService) {

        this.resend = new Resend(this.configService.getOrThrow<string>("RESEND_API_KEY"));

    };

    async sendUserCreatedEmail(user: { id: string; name: string; email: string }) {

        const { html, text } = userCreatedTemplate({
            appName: this.configService.get<string>("APP_NAME") ?? "Redis BullMQ Microservices",
            ...user, createdAt: new Date().toUTCString()
        });

        const { data, error } = await this.resend.emails.send({
            from: this.configService.getOrThrow<string>("EMAIL_FROM"),
            to: this.configService.getOrThrow<string>("ADMIN_EMAIL"),
            subject: `New User Created: ${user.name}`,
            html,
            text
        });

        if (error) {

            Logger.error(`Resend Failed: ${error.message}`);

            throw new Error(error.message);

        };

        return data;

    };

};