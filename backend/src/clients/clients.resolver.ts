import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { ClientsService } from './clients.service';
import { Client } from './client.schema';
import { CreateClientInput } from './dto/create-client.input';

@Resolver(() => Client)
export class ClientsResolver {
    constructor(private readonly clientsService: ClientsService) {}

    @Query(() => [Client], { name: 'clients' })
    async getClients() {
        return this.clientsService.findAll();
    }

    @Mutation(() => Client)
    async createClient(@Args('input') input: CreateClientInput) {
        return this.clientsService.create(input);
    }
}
