import { ClientsModule, Transport } from "@nestjs/microservices";
import { OrdersController } from "./orders/orders.controller.js";
import { UsersController } from "./users/users.controller.js";
import { MICROSERVICES_CLIENTS } from "./constants.js";
import { ConfigModule } from "@nestjs/config";
import { Module } from "@nestjs/common";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    }),
    ClientsModule.register([
      {
        name: MICROSERVICES_CLIENTS.ORDERS_SERVICE,
        transport: Transport.TCP,
        options: { port: 8001 }
      },
      {
        name: MICROSERVICES_CLIENTS.PRODUCTS_SERVICE,
        transport: Transport.TCP,
        options: { port: 8002, }
      },
      {
        name: MICROSERVICES_CLIENTS.USERS_SERVICE,
        transport: Transport.TCP,
        options: { port: 8003 }
      }
    ])
  ],
  controllers: [
    OrdersController,
    UsersController
  ]
})
export class AppModule { };