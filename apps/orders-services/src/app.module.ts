import { ClientsModule, Transport } from "@nestjs/microservices";
import { OrdersController } from "./orders/orders.controller.js";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { MICROSERVICES } from "./constants.js";
import { Module } from "@nestjs/common";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    }),
    ClientsModule.registerAsync([
      {
        name: MICROSERVICES.PRODUCT_REDIS_CLIENT,
        imports: [ConfigModule],
        inject: [ConfigService],
        useFactory: (configService: ConfigService) => ({
          transport: Transport.REDIS,
          options: {
            host: configService.get<string>("REDIS_HOST"),
            port: configService.get<number>("REDIS_PORT"),
            username: configService.get<string>("REDIS_USERNAME"),
            password: configService.get<string>("REDIS_PASSWORD"),
            ...(configService.get<string>("REDIS_TLS") === "true" && {
              tls: {}
            })
          }
        })
      }
    ])
  ],
  controllers: [OrdersController]
})
export class AppModule { };