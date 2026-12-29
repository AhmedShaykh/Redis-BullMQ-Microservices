import { ClientProxy, MessagePattern } from "@nestjs/microservices";
import { Controller, Inject } from "@nestjs/common";
import { MICROSERVICES } from "../constants.js";
import { firstValueFrom } from "rxjs";

@Controller("orders")
export class OrdersController {

    constructor(
        @Inject(MICROSERVICES.PRODUCT_REDIS_CLIENT)
        private readonly productRedisClient: ClientProxy
    ) { };

    @MessagePattern("create_order")
    async createOrder(order: any) {

        console.log({ message: "Order Received On The Order Microservices", order });

        this.productRedisClient.emit("order.created", order);

        const product = await firstValueFrom(this.productRedisClient.send("get_product", {}));

        return { message: "Order Created", order, product };

    };

};