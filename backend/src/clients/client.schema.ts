import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ObjectType, Field, ID } from '@nestjs/graphql';
import { Document, Types } from 'mongoose';

export type ClientDocument = Client & Document;

@ObjectType()
@Schema({ timestamps: true })
export class Client {
    @Field(() => ID)
    _id: Types.ObjectId;

    @Field()
    @Prop({ required: true })
    name: string;

    @Field()
    @Prop({ required: true, unique: true })
    email: string;

    @Field({ nullable: true })
    @Prop()
    phone?: string;
}

export const ClientSchema = SchemaFactory.createForClass(Client);