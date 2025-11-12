import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { OrdersService } from './orders.service';
import { Order } from './order.schema';
import { CreateOrderInput } from './dto/create-order.input';
import { GetUploadUrlInput } from './dto/get-upload-url.input';
import { PresignedUrlResponse } from './dto/presigned-url.response';

@Resolver(() => Order)
export class OrdersResolver {
    constructor(private readonly ordersService: OrdersService) {}

    @Query(() => [Order], { name: 'orders' })
    async getOrders() {
        return this.ordersService.findAll();
    }

    @Query(() => Order, { name: 'publicOrderByNumber', nullable: true })
    async publicOrderByNumber(@Args('orderNumber') orderNumber: string) {
        return this.ordersService.findByOrderNumber(orderNumber);
    }

    @Mutation(() => PresignedUrlResponse)
    async getUploadUrl(
        @Args('orderNumber') orderNumber: string,
        @Args('input') input: GetUploadUrlInput,
    ) {
        return this.ordersService.getUploadUrl(orderNumber, input);
    }

    @Mutation(() => Order)
    async createOrder(@Args('input') input: CreateOrderInput) {
        return this.ordersService.create(input);
    }
}
