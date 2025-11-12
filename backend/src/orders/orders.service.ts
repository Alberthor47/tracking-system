import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Order, OrderDocument } from './order.schema';
import { randomUUID } from 'crypto';
import { StorageService } from '../storage/storage.service';
import { GetUploadUrlInput } from './dto/get-upload-url.input';

@Injectable()
export class OrdersService {
  constructor(
    @InjectModel(Order.name) private orderModel: Model<OrderDocument>,
    private readonly storageService: StorageService,
  ) {}

  async create(createDto: Partial<Order>): Promise<Order> {
    const orderNumber = randomUUID();
    const created = await this.orderModel.create({ ...createDto, orderNumber });
    return created.toObject();
  }

  async findAll(): Promise<Order[]> {
    return this.orderModel.find().lean().exec();
  }

  async findByOrderNumber(orderNumber: string): Promise<Order | null> {
    return this.orderModel.findOne({ orderNumber }).lean().exec();
  }

  async getUploadUrl(
    orderNumber: string,
    getUploadUrlInput: GetUploadUrlInput,
  ): Promise<{ url: string; key: string }> {
    const order = await this.findByOrderNumber(orderNumber);
    if (!order) {
      throw new Error('Order not found');
    }
    return this.storageService.getPresignedUrl(
      orderNumber,
      getUploadUrlInput.fileName,
      getUploadUrlInput.contentType,
    );
  }
}
