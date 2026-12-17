import { Controller, Get, Query } from '@nestjs/common';

import { OrdersService } from './orders.service';
import { AdminOrderQueryDto } from './dto/admin-order-query.dto';

@Controller('admin/orders')
export class AdminOrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  async findAll(@Query() query: AdminOrderQueryDto) {
    return this.ordersService.findAdminOrders(query);
  }
}
