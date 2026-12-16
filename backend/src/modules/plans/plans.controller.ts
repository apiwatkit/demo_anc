import { Controller, Get, Query } from '@nestjs/common';

import { PlansService } from './plans.service';
import { PlanQueryDto } from './dto/plan-query.dto';

@Controller('plans')
export class PlansController {
  constructor(private readonly plansService: PlansService) {}

  @Get()
  async findAll(@Query() query: PlanQueryDto) {
    return this.plansService.findAll(query);
  }

  @Get('filters')
  async getFilters() {
    return this.plansService.getFilters();
  }
}
