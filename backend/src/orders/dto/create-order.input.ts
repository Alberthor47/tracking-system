import { InputType, Field, ID } from '@nestjs/graphql';
import { Types } from 'mongoose';

@InputType()
class InvoiceInput {
    @Field()
    totalAmountCents: number;

    @Field()
    advanceAmountCents: number;

    @Field()
    currency: string;

    @Field()
    paymentStatus: 'PENDING' | 'PARTIAL' | 'PAID';
}

@InputType()
export class CreateOrderInput {
    @Field(() => ID)
    client: Types.ObjectId;

    @Field()
    description: string;

    @Field(() => InvoiceInput)
    invoice: InvoiceInput;

    @Field()
    estimatedDelivery: Date;

    @Field()
    status: 'PENDING' | 'IN_PROGRESS' | 'READY' | 'DELIVERED';
}
