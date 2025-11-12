import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Client, ClientDocument } from './client.schema';

@Injectable()
export class ClientsService {
    constructor(@InjectModel(Client.name) private clientModel: Model<ClientDocument>) {}

    async create(createDto: Partial<Client>): Promise<Client> {
        const created = await this.clientModel.create(createDto);
        return created.toObject();
    }

    async findAll(): Promise<Client[]> {
        return this.clientModel.find().lean().exec();
    }

    async findByEmail(email: string): Promise<Client | null> {
        return this.clientModel.findOne({ email }).lean().exec();
    }
}
