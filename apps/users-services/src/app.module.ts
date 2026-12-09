import { UsersController } from "./users/users.controller.js";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { EmailProcessor } from "./email/email.processor.js";
import { EMAIL_QUEUE } from "./email/email.constants.js";
import { EmailService } from "./email/email.service.js";
import { BullModule } from "@nestjs/bullmq";
import { Module } from "@nestjs/common";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    }),
    BullModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        connection: {
          host: configService.get<string>("REDIS_HOST"),
          port: configService.get<number>("REDIS_PORT"),
          username: configService.get<string>("REDIS_USERNAME"),
          password: configService.get<string>("REDIS_PASSWORD"),
          ...(configService.get<string>("REDIS_TLS") === "true" && {
            tls: {}
          })
        },
        defaultJobOptions: {
          attempts: 3,
          backoff: { type: "exponential", delay: 2000 },
          removeOnComplete: 100,
          removeOnFail: 500
        }
      })
    }),
    BullModule.registerQueue({ name: EMAIL_QUEUE })
  ],
  controllers: [UsersController],
  providers: [
    EmailService,
    EmailProcessor
  ]
})
export class AppModule { };