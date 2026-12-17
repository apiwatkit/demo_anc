import { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';

import { PlanCoverage } from '../../entities/plan-coverage.entity';
import { InsurancePlan } from '../../entities/insurance-plan.entity';
import { Coverage } from '../../entities/coverage.entity';

export class PlanCoverageSeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    const plans = await em.find(InsurancePlan, {});
    const coverages = await em.find(Coverage, {});

    const planMap = new Map(plans.map((plan) => [plan.planCode, plan]));

    const coverageMap = new Map(
      coverages.map((coverage) => [coverage.name, coverage]),
    );

    const planCoverages = [
      // MOTOR-001: ประกันภัยรถยนต์ชั้น 1
      {
        planCode: 'MOTOR-001',
        coverageName: 'เสียชีวิตจากอุบัติเหตุ',
        sumInsured: '500000.00',
      },
      {
        planCode: 'MOTOR-001',
        coverageName: 'ค่ารักษาพยาบาลจากอุบัติเหตุ',
        sumInsured: '100000.00',
      },
      {
        planCode: 'MOTOR-001',
        coverageName: 'ทุพพลภาพถาวร',
        sumInsured: '500000.00',
      },

      // MOTOR-002: ประกันภัยรถยนต์ชั้น 2+
      {
        planCode: 'MOTOR-002',
        coverageName: 'เสียชีวิตจากอุบัติเหตุ',
        sumInsured: '500000.00',
      },
      {
        planCode: 'MOTOR-002',
        coverageName: 'ค่ารักษาพยาบาลจากอุบัติเหตุ',
        sumInsured: '100000.00',
      },

      // HEALTH-001: ประกันสุขภาพเหมาจ่าย
      {
        planCode: 'HEALTH-001',
        coverageName: 'ค่ารักษาพยาบาลผู้ป่วยใน',
        sumInsured: '1000000.00',
      },
      {
        planCode: 'HEALTH-001',
        coverageName: 'ค่าห้องพักโรงพยาบาล',
        sumInsured: '5000.00',
      },
      {
        planCode: 'HEALTH-001',
        coverageName: 'เสียชีวิตทุกกรณี',
        sumInsured: '100000.00',
      },

      // HEALTH-002: ประกันสุขภาพผู้ป่วยใน
      {
        planCode: 'HEALTH-002',
        coverageName: 'ค่ารักษาพยาบาลผู้ป่วยใน',
        sumInsured: '500000.00',
      },
      {
        planCode: 'HEALTH-002',
        coverageName: 'ค่าห้องพักโรงพยาบาล',
        sumInsured: '3000.00',
      },

      // HEALTH-003: ประกันสุขภาพครอบครัว
      {
        planCode: 'HEALTH-003',
        coverageName: 'ค่ารักษาพยาบาลผู้ป่วยใน',
        sumInsured: '2000000.00',
      },
      {
        planCode: 'HEALTH-003',
        coverageName: 'ค่าห้องพักโรงพยาบาล',
        sumInsured: '6000.00',
      },

      // HEALTH-004: ประกันสุขภาพแบบพื้นฐาน
      {
        planCode: 'HEALTH-004',
        coverageName: 'ค่ารักษาพยาบาลผู้ป่วยใน',
        sumInsured: '300000.00',
      },
      {
        planCode: 'HEALTH-004',
        coverageName: 'ค่าห้องพักโรงพยาบาล',
        sumInsured: '2000.00',
      },
    ];

    for (const item of planCoverages) {
      const plan = planMap.get(item.planCode);
      const coverage = coverageMap.get(item.coverageName);

      if (!plan) {
        throw new Error(
          `InsurancePlan ${item.planCode} not found. Please run InsurancePlanSeeder first.`,
        );
      }

      if (!coverage) {
        throw new Error(
          `Coverage ${item.coverageName} not found. Please run CoverageSeeder first.`,
        );
      }

      const exists = await em.findOne(PlanCoverage, {
        plan,
        coverage,
      });

      if (!exists) {
        em.create(PlanCoverage, {
          plan,
          coverage,
          sumInsured: item.sumInsured,
        });
      }
    }

    await em.flush();
  }
}
