import { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';

import { InsurancePlan } from '../../entities/insurance-plan.entity';
import { Insurer } from '../../entities/insurer.entity';
import { Category } from '../../entities/category.entity';

export class InsurancePlanSeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    const insurers = await em.find(Insurer, {
      name: {
        $in: [
          'บริษัท เอไอเอ จำกัด',
          'บริษัท เมืองไทยประกันภัย จำกัด',
          'บริษัท กรุงเทพประกันภัย จำกัด',
        ],
      },
    });

    const insurerMap = new Map(
      insurers.map((insurer) => [insurer.name, insurer]),
    );

    const categories = await em.find(Category, {});

    const categoryMap = new Map(
      categories.map((category) => [category.code, category]),
    );

    const requiredInsurers = [
      'บริษัท เอไอเอ จำกัด',
      'บริษัท เมืองไทยประกันภัย จำกัด',
      'บริษัท กรุงเทพประกันภัย จำกัด',
    ];

    for (const name of requiredInsurers) {
      if (!insurerMap.has(name)) {
        throw new Error(
          `Insurer ${name} not found. Please run InsurerSeeder first.`,
        );
      }
    }

    const motorCategory = categoryMap.get('MOTOR');
    const healthCategory = categoryMap.get('HEALTH');

    if (!motorCategory || !healthCategory) {
      throw new Error(
        'Category MOTOR or HEALTH not found. Please run CategorySeeder first.',
      );
    }

    const aia = insurerMap.get('บริษัท เอไอเอ จำกัด')!;
    const muangThai = insurerMap.get('บริษัท เมืองไทยประกันภัย จำกัด')!;
    const bangkok = insurerMap.get('บริษัท กรุงเทพประกันภัย จำกัด')!;

    const plans = [
      {
        insurer: aia,
        category: motorCategory,
        planCode: 'MOTOR-001',
        name: 'ประกันภัยรถยนต์ชั้น 1',
        description: 'ประกันภัยรถยนต์ประเภท 1',
      },
      {
        insurer: muangThai,
        category: motorCategory,
        planCode: 'MOTOR-002',
        name: 'ประกันภัยรถยนต์ชั้น 2+',
        description: 'ประกันภัยรถยนต์ประเภท 2 พลัส',
      },
      {
        insurer: bangkok,
        category: motorCategory,
        planCode: 'MOTOR-003',
        name: 'ประกันภัยรถยนต์ชั้น 3+',
        description: 'ประกันภัยรถยนต์ประเภท 3 พลัส',
      },
      {
        insurer: aia,
        category: motorCategory,
        planCode: 'MOTOR-004',
        name: 'ประกันภัยรถยนต์ชั้น 1 แบบประหยัด',
        description: 'ประกันภัยรถยนต์ประเภท 1 สำหรับผู้ต้องการเบี้ยประหยัด',
      },
      {
        insurer: aia,
        category: healthCategory,
        planCode: 'HEALTH-001',
        name: 'ประกันสุขภาพเหมาจ่าย',
        description: 'ประกันสุขภาพแบบเหมาจ่ายค่ารักษาพยาบาล',
      },
      {
        insurer: muangThai,
        category: healthCategory,
        planCode: 'HEALTH-002',
        name: 'ประกันสุขภาพผู้ป่วยใน',
        description: 'ประกันสุขภาพเน้นความคุ้มครองผู้ป่วยใน',
      },
      {
        insurer: bangkok,
        category: healthCategory,
        planCode: 'HEALTH-003',
        name: 'ประกันสุขภาพครอบครัว',
        description: 'ประกันสุขภาพสำหรับสมาชิกในครอบครัว',
      },
      {
        insurer: aia,
        category: healthCategory,
        planCode: 'HEALTH-004',
        name: 'ประกันสุขภาพแบบพื้นฐาน',
        description: 'ประกันสุขภาพสำหรับความคุ้มครองพื้นฐาน',
      },
    ];

    for (const plan of plans) {
      const exists = await em.findOne(InsurancePlan, {
        planCode: plan.planCode,
      });

      if (!exists) {
        em.create(InsurancePlan, {
          ...plan,
          isActive: true,
        });
      }
    }

    await em.flush();
  }
}
