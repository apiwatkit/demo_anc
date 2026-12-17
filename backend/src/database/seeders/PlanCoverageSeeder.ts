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

    type CoverageAssignment = {
      planCode: string;
      coverageName: string;
      sumInsured: string;
    };

    const assignments: CoverageAssignment[] = [];

    const add = (
      planCode: string,
      coverageName: string,
      sumInsured: string,
    ) => {
      assignments.push({
        planCode,
        coverageName,
        sumInsured,
      });
    };

    // ==========================================
    // MOTOR: ประกันภัยรถยนต์ (16 Plans)
    // ==========================================

    const motorPlans = [
      'MOTOR-001',
      'MOTOR-002',
      'MOTOR-003',
      'MOTOR-004',
      'MOTOR-005',
      'MOTOR-006',
      'MOTOR-007',
      'MOTOR-008',
      'MOTOR-009',
      'MOTOR-010',
      'MOTOR-011',
      'MOTOR-012',
      'MOTOR-013',
      'MOTOR-014',
      'MOTOR-015',
      'MOTOR-016',
    ];

    for (const planCode of motorPlans) {
      add(planCode, 'เสียชีวิตจากอุบัติเหตุ', '500000.00');
      add(planCode, 'ค่ารักษาพยาบาลจากอุบัติเหตุ', '100000.00');
      add(planCode, 'ทุพพลภาพถาวร', '500000.00');
    }

    // ==========================================
    // HEALTH: ประกันสุขภาพ (12 Plans)
    // ==========================================

    const healthPlans = [
      {
        planCode: 'HEALTH-001',
        inpatient: '1000000.00',
        room: '5000.00',
        death: '100000.00',
      },
      {
        planCode: 'HEALTH-002',
        inpatient: '500000.00',
        room: '3000.00',
        death: '50000.00',
      },
      {
        planCode: 'HEALTH-003',
        inpatient: '2000000.00',
        room: '6000.00',
        death: '200000.00',
      },
      {
        planCode: 'HEALTH-004',
        inpatient: '300000.00',
        room: '2000.00',
        death: '50000.00',
      },
      {
        planCode: 'HEALTH-005',
        inpatient: '200000.00',
        room: '1000.00',
        death: '50000.00',
      },
      {
        planCode: 'HEALTH-006',
        inpatient: '500000.00',
        room: '3000.00',
        death: '100000.00',
      },
      {
        planCode: 'HEALTH-007',
        inpatient: '500000.00',
        room: '2500.00',
        death: '100000.00',
      },
      {
        planCode: 'HEALTH-008',
        inpatient: '1000000.00',
        room: '4000.00',
        death: '200000.00',
      },
      {
        planCode: 'HEALTH-009',
        inpatient: '800000.00',
        room: '3500.00',
        death: '100000.00',
      },
      {
        planCode: 'HEALTH-010',
        inpatient: '1000000.00',
        room: '4000.00',
        death: '150000.00',
      },
      {
        planCode: 'HEALTH-011',
        inpatient: '2000000.00',
        room: '6000.00',
        death: '200000.00',
      },
      {
        planCode: 'HEALTH-012',
        inpatient: '300000.00',
        room: '2000.00',
        death: '50000.00',
      },
    ];

    for (const plan of healthPlans) {
      add(plan.planCode, 'ค่ารักษาพยาบาลผู้ป่วยใน', plan.inpatient);

      add(plan.planCode, 'ค่าห้องพักโรงพยาบาล', plan.room);

      add(plan.planCode, 'เสียชีวิตทุกกรณี', plan.death);
    }

    // ==========================================
    // LIFE: ประกันชีวิต (8 Plans)
    // ==========================================

    const lifePlans = [
      {
        planCode: 'LIFE-001',
        death: '2000000.00',
        disability: '2000000.00',
      },
      {
        planCode: 'LIFE-002',
        death: '1000000.00',
        disability: '1000000.00',
      },
      {
        planCode: 'LIFE-003',
        death: '1500000.00',
        disability: '1500000.00',
      },
      {
        planCode: 'LIFE-004',
        death: '2000000.00',
        disability: '2000000.00',
      },
      {
        planCode: 'LIFE-005',
        death: '1000000.00',
        disability: '1000000.00',
      },
      {
        planCode: 'LIFE-006',
        death: '500000.00',
        disability: '300000.00',
      },
      {
        planCode: 'LIFE-007',
        death: '1000000.00',
        disability: '1000000.00',
      },
      {
        planCode: 'LIFE-008',
        death: '1500000.00',
        disability: '1000000.00',
      },
    ];

    for (const plan of lifePlans) {
      add(plan.planCode, 'เสียชีวิตทุกกรณี', plan.death);

      add(plan.planCode, 'ทุพพลภาพถาวร', plan.disability);
    }

    // ==========================================
    // CREATE PLAN COVERAGES
    // ==========================================

    for (const item of assignments) {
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

    console.log(
      `PlanCoverageSeeder completed: ${assignments.length} assignments checked.`,
    );
  }
}
