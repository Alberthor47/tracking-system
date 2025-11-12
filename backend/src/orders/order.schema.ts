import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ObjectType, Field, ID } from '@nestjs/graphql';
import { Document, Types } from 'mongoose';

export type OrderDocument = Order & Document;

@ObjectType()
@Schema({ _id: true, timestamps: true })
export class Attachment {
    @Field(() => ID)
    _id: Types.ObjectId;

    @Field()
    @Prop()
    url: string;

    @Field()
    @Prop()
    objectKey: string;

    @Field()
    @Prop()
    filename: string;

    @Field()
    @Prop()
    size: number;

    @Field()
    @Prop()
    mimeType: string;

    @Field({ nullable: true })
    @Prop()
    checksum?: string;

    @Field()
    @Prop()
    uploadedAt: Date;
}

const AttachmentSchema = SchemaFactory.createForClass(Attachment);

@ObjectType()
@Schema({ timestamps: true })
export class Order {
    @Field(() => ID)
    _id: Types.ObjectId;

    @Field()
    @Prop({ required: true, unique: true })
    orderNumber: string; // will be UUIDv4

    @Field(() => ID)
    @Prop({ type: Types.ObjectId, ref: 'Client' })
    client: Types.ObjectId;

    @Field()
    @Prop()
    description: string;

    @Field(() => Invoice)
    @Prop({ type: Object })
    invoice: Invoice;

    @Field()
    @Prop()
    estimatedDelivery: Date;

    @Field()
    @Prop()
    status: 'PENDING' | 'IN_PROGRESS' | 'READY' | 'DELIVERED';

    @Field(() => [Attachment])
    @Prop({ type: [AttachmentSchema], default: [] })
    attachments: Attachment[];
}

@ObjectType()
class Invoice {
    @Field()
    totalAmountCents: number;

    @Field()
    advanceAmountCents: number;

    @Field()
    currency: string;

    @Field()
    paymentStatus: 'PENDING' | 'PARTIAL' | 'PAID';
}

export const OrderSchema = SchemaFactory.createForClass(Order);
export const AttachmentSchemaExport = AttachmentSchema;