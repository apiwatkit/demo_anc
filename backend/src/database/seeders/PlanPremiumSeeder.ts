import { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';

import { PlanPremium } from '../../entities/plan-premium.entity';
import { InsurancePlan } from '../../entities/insurance-plan.entity';

export class PlanPremiumSeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    const plans = await em.find(InsurancePlan, {});

    const planMap = new Map(plans.map((plan) => [plan.planCode, plan]));

    const premiums = [
      // MOTOR-001
      { planCode: 'MOTOR-001', minAge: 18, maxAge: 25, premium: '18000.00' },
      { planCode: 'MOTOR-001', minAge: 26, maxAge: 40, premium: '15000.00' },
      { planCode: 'MOTOR-001', minAge: 41, maxAge: 60, premium: '14000.00' },

      // MOTOR-002
      { planCode: 'MOTOR-002', minAge: 18, maxAge: 40, premium: '9500.00' },
      { planCode: 'MOTOR-002', minAge: 41, maxAge: 60, premium: '8500.00' },

      // MOTOR-003
      { planCode: 'MOTOR-003', minAge: 18, maxAge: 25, premium: '7500.00' },
      { planCode: 'MOTOR-003', minAge: 26, maxAge: 40, premium: '6800.00' },
      { planCode: 'MOTOR-003', minAge: 41, maxAge: 60, premium: '6200.00' },

      // MOTOR-004
      { planCode: 'MOTOR-004', minAge: 18, maxAge: 25, premium: '16000.00' },
      { planCode: 'MOTOR-004', minAge: 26, maxAge: 40, premium: '13500.00' },
      { planCode: 'MOTOR-004', minAge: 41, maxAge: 60, premium: '12500.00' },

      // MOTOR-005
      { planCode: 'MOTOR-005', minAge: 18, maxAge: 25, premium: '19000.00' },
      { planCode: 'MOTOR-005', minAge: 26, maxAge: 40, premium: '16000.00' },
      { planCode: 'MOTOR-005', minAge: 41, maxAge: 60, premium: '15000.00' },

      // MOTOR-006
      { planCode: 'MOTOR-006', minAge: 18, maxAge: 25, premium: '11000.00' },
      { planCode: 'MOTOR-006', minAge: 26, maxAge: 40, premium: '9800.00' },
      { planCode: 'MOTOR-006', minAge: 41, maxAge: 60, premium: '9000.00' },

      // MOTOR-007
      { planCode: 'MOTOR-007', minAge: 18, maxAge: 25, premium: '8500.00' },
      { planCode: 'MOTOR-007', minAge: 26, maxAge: 40, premium: '7600.00' },
      { planCode: 'MOTOR-007', minAge: 41, maxAge: 60, premium: '7000.00' },

      // MOTOR-008
      { planCode: 'MOTOR-008', minAge: 18, maxAge: 25, premium: '12500.00' },
      { planCode: 'MOTOR-008', minAge: 26, maxAge: 40, premium: '11000.00' },
      { planCode: 'MOTOR-008', minAge: 41, maxAge: 60, premium: '10000.00' },

      // MOTOR-009
      { planCode: 'MOTOR-009', minAge: 18, maxAge: 25, premium: '17500.00' },
      { planCode: 'MOTOR-009', minAge: 26, maxAge: 40, premium: '15000.00' },
      { planCode: 'MOTOR-009', minAge: 41, maxAge: 60, premium: '14000.00' },

      // MOTOR-010
      { planCode: 'MOTOR-010', minAge: 18, maxAge: 25, premium: '10500.00' },
      { planCode: 'MOTOR-010', minAge: 26, maxAge: 40, premium: '9200.00' },
      { planCode: 'MOTOR-010', minAge: 41, maxAge: 60, premium: '8500.00' },

      // MOTOR-011
      { planCode: 'MOTOR-011', minAge: 18, maxAge: 25, premium: '8000.00' },
      { planCode: 'MOTOR-011', minAge: 26, maxAge: 40, premium: '7200.00' },
      { planCode: 'MOTOR-011', minAge: 41, maxAge: 60, premium: '6500.00' },

      // MOTOR-012
      { planCode: 'MOTOR-012', minAge: 18, maxAge: 25, premium: '14000.00' },
      { planCode: 'MOTOR-012', minAge: 26, maxAge: 40, premium: '12000.00' },
      { planCode: 'MOTOR-012', minAge: 41, maxAge: 60, premium: '11000.00' },

      // MOTOR-013
      { planCode: 'MOTOR-013', minAge: 18, maxAge: 25, premium: '20000.00' },
      { planCode: 'MOTOR-013', minAge: 26, maxAge: 40, premium: '17500.00' },
      { planCode: 'MOTOR-013', minAge: 41, maxAge: 60, premium: '16000.00' },

      // MOTOR-014
      { planCode: 'MOTOR-014', minAge: 18, maxAge: 25, premium: '11500.00' },
      { planCode: 'MOTOR-014', minAge: 26, maxAge: 40, premium: '10000.00' },
      { planCode: 'MOTOR-014', minAge: 41, maxAge: 60, premium: '9200.00' },

      // MOTOR-015
      { planCode: 'MOTOR-015', minAge: 18, maxAge: 25, premium: '9000.00' },
      { planCode: 'MOTOR-015', minAge: 26, maxAge: 40, premium: '8000.00' },
      { planCode: 'MOTOR-015', minAge: 41, maxAge: 60, premium: '7300.00' },

      // MOTOR-016
      { planCode: 'MOTOR-016', minAge: 18, maxAge: 25, premium: '15000.00' },
      { planCode: 'MOTOR-016', minAge: 26, maxAge: 40, premium: '13000.00' },
      { planCode: 'MOTOR-016', minAge: 41, maxAge: 60, premium: '12000.00' },

      // HEALTH-001
      { planCode: 'HEALTH-001', minAge: 18, maxAge: 30, premium: '12000.00' },
      { planCode: 'HEALTH-001', minAge: 31, maxAge: 45, premium: '18000.00' },
      { planCode: 'HEALTH-001', minAge: 46, maxAge: 60, premium: '25000.00' },

      // HEALTH-002
      { planCode: 'HEALTH-002', minAge: 18, maxAge: 30, premium: '9000.00' },
      { planCode: 'HEALTH-002', minAge: 31, maxAge: 45, premium: '14000.00' },
      { planCode: 'HEALTH-002', minAge: 46, maxAge: 60, premium: '20000.00' },

      // HEALTH-003
      { planCode: 'HEALTH-003', minAge: 18, maxAge: 30, premium: '15000.00' },
      { planCode: 'HEALTH-003', minAge: 31, maxAge: 45, premium: '22000.00' },
      { planCode: 'HEALTH-003', minAge: 46, maxAge: 60, premium: '30000.00' },

      // HEALTH-004
      { planCode: 'HEALTH-004', minAge: 18, maxAge: 30, premium: '7000.00' },
      { planCode: 'HEALTH-004', minAge: 31, maxAge: 45, premium: '11000.00' },
      { planCode: 'HEALTH-004', minAge: 46, maxAge: 60, premium: '16000.00' },

      // HEALTH-005
      { planCode: 'HEALTH-005', minAge: 18, maxAge: 30, premium: '13000.00' },
      { planCode: 'HEALTH-005', minAge: 31, maxAge: 45, premium: '19000.00' },
      { planCode: 'HEALTH-005', minAge: 46, maxAge: 60, premium: '27000.00' },

      // HEALTH-006
      { planCode: 'HEALTH-006', minAge: 18, maxAge: 30, premium: '10000.00' },
      { planCode: 'HEALTH-006', minAge: 31, maxAge: 45, premium: '16000.00' },
      { planCode: 'HEALTH-006', minAge: 46, maxAge: 60, premium: '23000.00' },

      // HEALTH-007
      { planCode: 'HEALTH-007', minAge: 18, maxAge: 30, premium: '16000.00' },
      { planCode: 'HEALTH-007', minAge: 31, maxAge: 45, premium: '24000.00' },
      { planCode: 'HEALTH-007', minAge: 46, maxAge: 60, premium: '33000.00' },

      // HEALTH-008
      { planCode: 'HEALTH-008', minAge: 18, maxAge: 30, premium: '8000.00' },
      { planCode: 'HEALTH-008', minAge: 31, maxAge: 45, premium: '12000.00' },
      { planCode: 'HEALTH-008', minAge: 46, maxAge: 60, premium: '17000.00' },

      // HEALTH-009
      { planCode: 'HEALTH-009', minAge: 18, maxAge: 30, premium: '14000.00' },
      { planCode: 'HEALTH-009', minAge: 31, maxAge: 45, premium: '20000.00' },
      { planCode: 'HEALTH-009', minAge: 46, maxAge: 60, premium: '28000.00' },

      // HEALTH-010
      { planCode: 'HEALTH-010', minAge: 18, maxAge: 30, premium: '11000.00' },
      { planCode: 'HEALTH-010', minAge: 31, maxAge: 45, premium: '17000.00' },
      { planCode: 'HEALTH-010', minAge: 46, maxAge: 60, premium: '24000.00' },

      // HEALTH-011
      { planCode: 'HEALTH-011', minAge: 18, maxAge: 30, premium: '18000.00' },
      { planCode: 'HEALTH-011', minAge: 31, maxAge: 45, premium: '26000.00' },
      { planCode: 'HEALTH-011', minAge: 46, maxAge: 60, premium: '35000.00' },

      // HEALTH-012
      { planCode: 'HEALTH-012', minAge: 18, maxAge: 30, premium: '7500.00' },
      { planCode: 'HEALTH-012', minAge: 31, maxAge: 45, premium: '11500.00' },
      { planCode: 'HEALTH-012', minAge: 46, maxAge: 60, premium: '16500.00' },

      // LIFE-001
      { planCode: 'LIFE-001', minAge: 18, maxAge: 30, premium: '5000.00' },
      { planCode: 'LIFE-001', minAge: 31, maxAge: 45, premium: '8500.00' },
      { planCode: 'LIFE-001', minAge: 46, maxAge: 60, premium: '13000.00' },

      // LIFE-002
      { planCode: 'LIFE-002', minAge: 18, maxAge: 30, premium: '6000.00' },
      { planCode: 'LIFE-002', minAge: 31, maxAge: 45, premium: '9500.00' },
      { planCode: 'LIFE-002', minAge: 46, maxAge: 60, premium: '14500.00' },

      // LIFE-003
      { planCode: 'LIFE-003', minAge: 18, maxAge: 30, premium: '7000.00' },
      { planCode: 'LIFE-003', minAge: 31, maxAge: 45, premium: '11000.00' },
      { planCode: 'LIFE-003', minAge: 46, maxAge: 60, premium: '16000.00' },

      // LIFE-004
      { planCode: 'LIFE-004', minAge: 18, maxAge: 30, premium: '4500.00' },
      { planCode: 'LIFE-004', minAge: 31, maxAge: 45, premium: '7500.00' },
      { planCode: 'LIFE-004', minAge: 46, maxAge: 60, premium: '11500.00' },

      // LIFE-005
      { planCode: 'LIFE-005', minAge: 18, maxAge: 30, premium: '8000.00' },
      { planCode: 'LIFE-005', minAge: 31, maxAge: 45, premium: '12500.00' },
      { planCode: 'LIFE-005', minAge: 46, maxAge: 60, premium: '18000.00' },

      // LIFE-006
      { planCode: 'LIFE-006', minAge: 18, maxAge: 30, premium: '5500.00' },
      { planCode: 'LIFE-006', minAge: 31, maxAge: 45, premium: '9000.00' },
      { planCode: 'LIFE-006', minAge: 46, maxAge: 60, premium: '13500.00' },

      // LIFE-007
      { planCode: 'LIFE-007', minAge: 18, maxAge: 30, premium: '9000.00' },
      { planCode: 'LIFE-007', minAge: 31, maxAge: 45, premium: '14000.00' },
      { planCode: 'LIFE-007', minAge: 46, maxAge: 60, premium: '20000.00' },

      // LIFE-008
      { planCode: 'LIFE-008', minAge: 18, maxAge: 30, premium: '6500.00' },
      { planCode: 'LIFE-008', minAge: 31, maxAge: 45, premium: '10500.00' },
      { planCode: 'LIFE-008', minAge: 46, maxAge: 60, premium: '15500.00' },
    ];

    for (const item of premiums) {
      const plan = planMap.get(item.planCode);

      if (!plan) {
        throw new Error(
          `InsurancePlan ${item.planCode} not found. Please run InsurancePlanSeeder first.`,
        );
      }

      const exists = await em.findOne(PlanPremium, {
        plan,
        minAge: item.minAge,
        maxAge: item.maxAge,
      });

      if (!exists) {
        em.create(PlanPremium, {
          plan,
          minAge: item.minAge,
          maxAge: item.maxAge,
          premium: item.premium,
          effectiveFrom: new Date(),
          effectiveTo: undefined,
        });
      }
    }

    await em.flush();
  }
}
