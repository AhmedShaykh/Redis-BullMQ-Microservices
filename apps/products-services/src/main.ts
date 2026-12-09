import { MicroserviceOptions, Transport } from "@nestjs/microservices";
import { AppModule } from "./app.module.js";
import { NestFactory } from "@nestjs/core";
import { Logger } from "@nestjs/common";

async function bootstrap() {

  const port = 8002;

  const tcpMicroservice = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.TCP,
      options: { port }
    });

  const redisMicroservice = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.REDIS,
      options: {
        host: process.env.REDIS_HOST,
        port: Number(process.env.REDIS_PORT),
        username: process.env.REDIS_USERNAME,
        password: process.env.REDIS_PASSWORD,
        ...(process.env.REDIS_TLS === "true" && {
          tls: {}
        })
      }
    });

  await Promise.all([tcpMicroservice.listen(), redisMicroservice.listen()]);

  Logger.log(`Products Microservices Is Running On Port ${port}`);

  Logger.log(`Products Microservices Listening To Aiven Redis`);

};

bootstrap();