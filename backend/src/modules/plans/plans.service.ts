import { Injectable } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/core';

import { InsurancePlan, PlanCoverage, PlanPremium } from '@/entities';

import { PlanQueryDto } from './dto/plan-query.dto';

@Injectable()
export class PlansService {
  constructor(private readonly em: EntityManager) {}

  async findAll(query: PlanQueryDto) {
    const { category, insurer, coverage, age, per_page = 10, page = 1 } = query;

    const now = new Date();
    const offset = (page - 1) * per_page;

    // 1. กรองแผนที่มี Coverage ครบทุกตัวที่เลือก
    let coveragePlanIds: number[] | undefined;

    if (coverage?.length) {
      const planCoverages = await this.em.find(
        PlanCoverage,
        {
          coverage: { id: { $in: coverage } },
        },
        {
          fields: ['plan', 'coverage'],
        },
      );

      const coverageMap = new Map<number, Set<number>>();

      for (const item of planCoverages) {
        const planId = item.plan.id;
        const coverageId = item.coverage.id;

        if (!coverageMap.has(planId)) {
          coverageMap.set(planId, new Set());
        }

        coverageMap.get(planId)!.add(coverageId);
      }

      coveragePlanIds = [...coverageMap.entries()]
        .filter(([, coverageIds]) =>
          coverage.every((id) => coverageIds.has(id)),
        )
        .map(([planId]) => planId);

      // ไม่มีแผนไหนที่มี Coverage ครบ
      if (coveragePlanIds.length === 0) {
        return this.emptyResult(page, per_page);
      }
    }

    // 2. กรองแผนตามอายุและช่วงเวลาที่ Premium มีผล
    let premiumPlanIds: number[] | undefined;

    if (age !== undefined) {
      const premiums = await this.em.find(
        PlanPremium,
        {
          minAge: { $lte: age },
          maxAge: { $gte: age },
          $and: [
            {
              $or: [{ effectiveFrom: null }, { effectiveFrom: { $lte: now } }],
            },
            {
              $or: [{ effectiveTo: null }, { effectiveTo: { $gte: now } }],
            },
          ],
        },
        {
          fields: ['plan'],
        },
      );

      premiumPlanIds = [...new Set(premiums.map((item) => item.plan.id))];

      if (premiumPlanIds.length === 0) {
        return this.emptyResult(page, per_page);
      }
    }

    // 3. สร้างเงื่อนไขค้นหา InsurancePlan
    const where: Record<string, any> = {
      isActive: true,
    };

    if (category !== undefined) {
      where.category = category;
    }

    if (insurer !== undefined) {
      where.insurer = insurer;
    }

    if (coveragePlanIds !== undefined) {
      where.id = { $in: coveragePlanIds };
    }

    if (premiumPlanIds !== undefined) {
      if (where.id) {
        const allowedIds = new Set(coveragePlanIds);

        where.id = {
          $in: premiumPlanIds.filter((id) => allowedIds.has(id)),
        };

        if ((where.id.$in as number[]).length === 0) {
          return this.emptyResult(page, per_page);
        }
      } else {
        where.id = { $in: premiumPlanIds };
      }
    }

    // 4. ดึงข้อมูลพร้อม Pagination
    const [plans, total] = await this.em.findAndCount(InsurancePlan, where, {
      populate: [
        'insurer',
        'category',
        'coverages',
        'coverages.coverage',
        'premiums',
      ],
      limit: per_page,
      offset,
      orderBy: {
        id: 'DESC',
      },
    });

    // 5. จัดรูปแบบ Response
    const data = plans.map((plan) => {
      const validPremiums = plan.premiums.getItems().filter((premium) => {
        if (age !== undefined) {
          return (
            premium.minAge <= age &&
            premium.maxAge >= age &&
            (!premium.effectiveFrom || premium.effectiveFrom <= now) &&
            (!premium.effectiveTo || premium.effectiveTo >= now)
          );
        }

        return true;
      });

      return {
        id: plan.id,
        plan_code: plan.planCode,
        name: plan.name,
        description: plan.description,
        insurer: {
          id: plan.insurer.id,
          name: plan.insurer.name,
        },
        category: {
          id: plan.category.id,
          name: plan.category.name,
        },
        premiums: validPremiums.map((premium) => ({
          min_age: premium.minAge,
          max_age: premium.maxAge,
          premium: premium.premium,
          effective_from: premium.effectiveFrom,
          effective_to: premium.effectiveTo,
        })),
        coverages: plan.coverages.getItems().map((item) => ({
          id: item.coverage.id,
          name: item.coverage.name,
          description: item.coverage.description,
          sum_insured: item.sumInsured,
        })),
      };
    });

    return {
      data,
      pagination: {
        total,
        per_page,
        current_page: page,
        last_page: Math.ceil(total / per_page),
      },
    };
  }

  private emptyResult(page: number, per_page: number) {
    return {
      data: [],
      pagination: {
        total: 0,
        per_page,
        current_page: page,
        last_page: 0,
      },
    };
  }

  async getFilters() {
    // ดึงแผนประกันที่เปิดใช้งาน
    const plans = await this.em.find(
      InsurancePlan,
      { isActive: true },
      {
        populate: ['category', 'insurer'],
      },
    );

    // รวบรวมประเภทประกันและบริษัทประกันแบบไม่ซ้ำ
    const categories = new Map<number, any>();
    const insurers = new Map<number, any>();

    for (const plan of plans) {
      categories.set(plan.category.id, {
        id: plan.category.id,
        name: plan.category.name,
      });

      insurers.set(plan.insurer.id, {
        id: plan.insurer.id,
        name: plan.insurer.name,
      });
    }

    // ดึง Coverage ของแผนที่เปิดใช้งาน
    const planCoverages = await this.em.find(
      PlanCoverage,
      {
        plan: { isActive: true },
      },
      {
        populate: ['coverage'],
      },
    );

    const coverages = new Map<number, any>();

    for (const item of planCoverages) {
      coverages.set(item.coverage.id, {
        id: item.coverage.id,
        name: item.coverage.name,
      });
    }

    return {
      categories: [...categories.values()],
      insurers: [...insurers.values()],
      coverages: [...coverages.values()],
    };
  }
}
