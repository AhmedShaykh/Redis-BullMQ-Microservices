import { EventPattern, MessagePattern, Payload } from "@nestjs/microservices";
import { Controller } from "@nestjs/common";
import { randomUUID } from "crypto";

@Controller("products")
export class ProductsController {

    @MessagePattern("get_product")
    getProduct(@Payload() data: { id?: string }) {

        return {
            id: data?.id ?? randomUUID(),
            name: "Macbook",
            price: 10000
        };

    };

    @EventPattern("order.created")
    async updateStock(order: { id: number; productId: number }) {

        console.log("Checking Stock For The Product: ", order.productId);

        console.log("Stock Updated");

    };

};