import {
  BadRequestException,
  ConflictException,
  Injectable,
} from '@nestjs/common';

import { InjectEntityManager } from '@mikro-orm/nestjs';

import { randomUUID } from 'crypto';

import {
  Order,
  OrderItem,
  Insured,
  InsuredPerson,
  InsurancePlan,
  PlanPremium,
} from '@/entities';

import { OrderStatus } from '@/enums';
import { CreateOrderDto } from './dto/create-order.dto';
import { EntityManager } from '@mikro-orm/mysql';

import { FilterQuery } from '@mikro-orm/core';
import { AdminOrderQueryDto } from './dto/admin-order-query.dto';

@Injectable()
export class OrdersService {
  constructor(private readonly em: EntityManager) {}

  // Calculate age at purchase date
  private calculateAge(dateOfBirth: Date, referenceDate: Date): number {
    let age = referenceDate.getFullYear() - dateOfBirth.getFullYear();

    const monthDiff = referenceDate.getMonth() - dateOfBirth.getMonth();

    const dayDiff = referenceDate.getDate() - dateOfBirth.getDate();

    if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
      age--;
    }

    return age;
  }

  // Find premium according to insured age and effective date
  private async findPlanPremium(
    em: EntityManager,
    planId: number,
    age: number,
    referenceDate: Date,
  ): Promise<PlanPremium> {
    const premiums = await em.find(PlanPremium, {
      plan: planId,
      minAge: { $lte: age },
      maxAge: { $gte: age },
    });

    const effectivePremiums = premiums.filter((item) => {
      return (
        (!item.effectiveFrom || item.effectiveFrom <= referenceDate) &&
        (!item.effectiveTo || item.effectiveTo >= referenceDate)
      );
    });

    if (effectivePremiums.length === 0) {
      throw new BadRequestException({
        message: 'ไม่สามารถทำประกันได้',
        errors: [
          {
            field: 'age',
            planId,
            age,
            message: 'อายุไม่อยู่ในช่วงรับประกัน',
          },
        ],
      });
    }

    if (effectivePremiums.length > 1) {
      throw new ConflictException(`พบอัตราเบี้ยประกันซ้ำซ้อนสำหรับ Plan ID ${planId}`);
    }

    return effectivePremiums[0];
  }

  // Find existing insured or create new insured
  private async findOrCreateInsured(
    em: EntityManager,
    data: {
      nationalId: string;
      firstName: string;
      lastName: string;
      dateOfBirth: Date;
    },
  ): Promise<Insured> {
    const existing = await em.findOne(Insured, {
      nationalId: data.nationalId,
    });

    if (existing) {
      const existingDate = existing.dateOfBirth.toISOString().slice(0, 10);

      const newDate = data.dateOfBirth.toISOString().slice(0, 10);

      if (
        existing.firstName !== data.firstName ||
        existing.lastName !== data.lastName ||
        existingDate !== newDate
      ) {
        throw new ConflictException({
          message: 'ข้อมูลผู้เอาประกันไม่ตรงกับข้อมูลที่มีอยู่',
          errors: [
            {
              field: 'nationalId',
              message: 'เลขบัตรประชาชนนี้มีข้อมูลอยู่แล้ว',
            },
          ],
        });
      }

      return existing;
    }

    const insured = em.create(Insured, data);

    em.persist(insured);

    return insured;
  }

  // Convert decimal amount to cents
  private toCents(value: string): bigint {
    if (!/^\d+(\.\d{1,2})?$/.test(value)) {
      throw new Error('Invalid premium amount');
    }

    const [integer, decimal = ''] = value.split('.');

    return BigInt(integer) * 100n + BigInt(decimal.padEnd(2, '0'));
  }

  // Convert cents to decimal string
  private formatMoney(cents: bigint): string {
    const integer = cents / 100n;
    const decimal = (cents % 100n).toString().padStart(2, '0');

    return `${integer}.${decimal}`;
  }

  // Mask personal information
  private maskNationalId(nationalId: string): string {
    const maskNationalId = nationalId.replace(
      /^(\d)(\d{4})(\d{5})(\d{2})(\d)$/,
      '$1-xxxx-xxxxx-$4-$5',
    );
    return maskNationalId;
  }

  private maskPhone(phone: string): string {
    if (phone.length !== 10) {
      return phone.replace(/\d(?=\d{2})/g, 'x');
    }

    return `${phone.slice(0, 2)}xxxxxx${phone.slice(-2)}`;
  }

  // Validate date of birth
  private parseDateOfBirth(
    value: string,
    field: string,
    referenceDate: Date,
  ): Date {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      throw new BadRequestException({
        message: 'วันเกิดไม่ถูกต้อง',
        errors: [
          {
            field,
            message: 'รูปแบบวันเกิดต้องเป็น YYYY-MM-DD',
          },
        ],
      });
    }

    const date = new Date(`${value}T00:00:00.000Z`);

    if (
      Number.isNaN(date.getTime()) ||
      date.toISOString().slice(0, 10) !== value ||
      date > referenceDate
    ) {
      throw new BadRequestException({
        message: 'วันเกิดไม่ถูกต้อง',
        errors: [
          {
            field,
            message: 'วันเกิดไม่ถูกต้องหรือเป็นวันที่ในอนาคต',
          },
        ],
      });
    }

    return date;
  }

  // Create order
  async createOrder(dto: CreateOrderDto) {
    const orderedAt = new Date();

    return this.em.transactional(async (tx) => {
      const order = tx.create(Order, {
        orderNo: `ORD-${randomUUID()}`,
        buyerFirstName: dto.buyerFirstName,
        buyerLastName: dto.buyerLastName,
        email: dto.email,
        phone: dto.phone,
        shippingAddress: dto.shippingAddress,
        status: OrderStatus.PLACED_ORDER,
        orderedAt,
        totalPremium: '0.00',
      });

      tx.persist(order);

      let orderTotal = 0n;

      const responseItems = [];

      // Process each plan
      for (let i = 0; i < dto.items.length; i++) {
        const itemDto = dto.items[i];

        const plan = await tx.findOne(
          InsurancePlan,
          {
            id: itemDto.planId,
            isActive: true,
          },
          {
            populate: ['insurer'],
          },
        );

        if (!plan) {
          throw new BadRequestException({
            message: 'ไม่พบแผนประกัน',
            errors: [
              {
                field: `items[${i}].planId`,
                message: 'ไม่พบแผนประกันหรือแผนประกันไม่เปิดใช้งาน',
              },
            ],
          });
        }

        const orderItem = tx.create(OrderItem, {
          order,
          plan,
          planNameSnapshot: plan.name,
          insurerNameSnapshot: plan.insurer.name,
          premiumSnapshot: '0.00',
        });

        tx.persist(orderItem);

        let itemTotal = 0n;

        // Process insured persons
        for (let j = 0; j < itemDto.insuredPersons.length; j++) {
          const personDto = itemDto.insuredPersons[j];

          const fieldPrefix = `items[${i}].insuredPersons[${j}]`;

          const dateOfBirth = this.parseDateOfBirth(
            personDto.dateOfBirth,
            `${fieldPrefix}.dateOfBirth`,
            orderedAt,
          );

          const age = this.calculateAge(dateOfBirth, orderedAt);

          const planPremium = await this.findPlanPremium(
            tx,
            plan.id,
            age,
            orderedAt,
          ).catch((error) => {
            if (error instanceof BadRequestException) {
              throw new BadRequestException({
                message: 'ไม่สามารถทำประกันได้',
                errors: [
                  {
                    field: `${fieldPrefix}.dateOfBirth`,
                    planId: plan.id,
                    age,
                    message: 'อายุไม่อยู่ในช่วงรับประกัน',
                  },
                ],
              });
            }

            throw error;
          });

          const insured = await this.findOrCreateInsured(tx, {
            nationalId: personDto.nationalId,
            firstName: personDto.firstName,
            lastName: personDto.lastName,
            dateOfBirth,
          });

          const premiumCents = this.toCents(planPremium.premium);

          const premium = this.formatMoney(premiumCents);

          const insuredPerson = tx.create(InsuredPerson, {
            orderItem,
            insured,
            ageAtPurchase: age,
            premiumSnapshot: premium,
          });

          tx.persist(insuredPerson);

          itemTotal += premiumCents;
        }

        orderItem.premiumSnapshot = this.formatMoney(itemTotal);

        orderTotal += itemTotal;

        responseItems.push({
          planId: plan.id,
          planName: plan.name,
          insurerName: plan.insurer.name,
          premiumSnapshot: orderItem.premiumSnapshot,
          insuredPersons: itemDto.insuredPersons.map((person) => ({
            nationalId: this.maskNationalId(person.nationalId),
            firstName: person.firstName,
            lastName: person.lastName,
            dateOfBirth: person.dateOfBirth,
          })),
        });
      }

      // Update total premium
      order.totalPremium = this.formatMoney(orderTotal);
      order.status = OrderStatus.PAID;
      order.paidAt = orderedAt;

      await tx.flush();

      // Return masked response
      return {
        id: order.id,
        orderNo: order.orderNo,
        buyer: {
          firstName: order.buyerFirstName,
          lastName: order.buyerLastName,
          email: order.email,
          phone: this.maskPhone(order.phone),
        },
        shippingAddress: order.shippingAddress,
        status: order.status,
        orderedAt: order.orderedAt,
        totalPremium: order.totalPremium,
        items: responseItems,
      };
    });
  }

  // Find orders for admin
  async findAdminOrders(query: AdminOrderQueryDto) {
    const {
      status,
      paymentDateFrom,
      paymentDateTo,
      search,
      page = 1,
      limit = 10,
    } = query;

    const where: FilterQuery<Order> = {};

    // Filter by order status
    if (status) {
      where.status = status as OrderStatus;
    }

    // Filter by payment date
    if (paymentDateFrom || paymentDateTo) {
      where.paidAt = {
        ...(paymentDateFrom
          ? { $gte: new Date(`${paymentDateFrom}T00:00:00.000Z`) }
          : {}),
        ...(paymentDateTo
          ? {
              $lt: new Date(
                new Date(`${paymentDateTo}T00:00:00.000Z`).getTime() +
                  24 * 60 * 60 * 1000,
              ),
            }
          : {}),
      };
    }

    // Search by order number or buyer name
    if (search?.trim()) {
      const keyword = search.trim();

      where.$or = [
        { orderNo: { $like: `%${keyword}%` } },
        { buyerFirstName: { $like: `%${keyword}%` } },
        { buyerLastName: { $like: `%${keyword}%` } },
      ];
    }

    const [orders, total] = await this.em.findAndCount(Order, where, {
      orderBy: {
        orderedAt: 'DESC',
      },
      limit,
      offset: (page - 1) * limit,
    });

    return {
      data: orders.map((order) => ({
        id: order.id,
        orderNo: order.orderNo,
        buyer: {
          firstName: order.buyerFirstName,
          lastName: order.buyerLastName,
          email: order.email,
          phone: this.maskPhone(order.phone),
        },
        status: order.status,
        orderedAt: order.orderedAt,
        paidAt: order.paidAt ?? null,
        totalPremium: order.totalPremium,
      })),
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }
}
