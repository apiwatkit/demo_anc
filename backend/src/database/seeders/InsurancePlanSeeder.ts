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
    const lifeCategory = categoryMap.get('LIFE');

    if (!motorCategory || !healthCategory || !lifeCategory) {
      throw new Error(
        'Category MOTOR or HEALTH or LIFE not found. Please run CategorySeeder first.',
      );
    }

    const aia = insurerMap.get('บริษัท เอไอเอ จำกัด')!;
    const muangThai = insurerMap.get('บริษัท เมืองไทยประกันภัย จำกัด')!;
    const bangkok = insurerMap.get('บริษัท กรุงเทพประกันภัย จำกัด')!;

    const plans = [
      // ==========================================
      // MOTOR: ประกันภัยรถยนต์ (16 Plans)
      // ==========================================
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
        insurer: muangThai,
        category: motorCategory,
        planCode: 'MOTOR-005',
        name: 'ประกันภัยรถยนต์ชั้น 2',
        description: 'ประกันภัยรถยนต์ประเภท 2',
      },
      {
        insurer: bangkok,
        category: motorCategory,
        planCode: 'MOTOR-006',
        name: 'ประกันภัยรถยนต์ชั้น 3',
        description: 'ประกันภัยรถยนต์ประเภท 3',
      },
      {
        insurer: aia,
        category: motorCategory,
        planCode: 'MOTOR-007',
        name: 'ประกันภัยรถยนต์ไฟฟ้า',
        description: 'ประกันภัยสำหรับรถยนต์ไฟฟ้า',
      },
      {
        insurer: muangThai,
        category: motorCategory,
        planCode: 'MOTOR-008',
        name: 'ประกันภัยรถยนต์สำหรับมือใหม่',
        description: 'ประกันภัยรถยนต์สำหรับผู้ขับขี่มือใหม่',
      },
      {
        insurer: bangkok,
        category: motorCategory,
        planCode: 'MOTOR-009',
        name: 'ประกันภัยรถยนต์ใช้งานส่วนบุคคล',
        description: 'ประกันภัยรถยนต์สำหรับการใช้งานส่วนบุคคล',
      },
      {
        insurer: aia,
        category: motorCategory,
        planCode: 'MOTOR-010',
        name: 'ประกันภัยรถยนต์สำหรับครอบครัว',
        description: 'ประกันภัยรถยนต์สำหรับรถยนต์ที่ใช้ภายในครอบครัว',
      },
      {
        insurer: muangThai,
        category: motorCategory,
        planCode: 'MOTOR-011',
        name: 'ประกันภัยรถยนต์ระยะสั้น',
        description: 'ประกันภัยรถยนต์สำหรับการใช้งานในช่วงเวลาที่กำหนด',
      },
      {
        insurer: bangkok,
        category: motorCategory,
        planCode: 'MOTOR-012',
        name: 'ประกันภัยรถยนต์แบบระบุผู้ขับขี่',
        description: 'ประกันภัยรถยนต์ที่ระบุรายชื่อผู้ขับขี่',
      },
      {
        insurer: aia,
        category: motorCategory,
        planCode: 'MOTOR-013',
        name: 'ประกันภัยรถยนต์สำหรับรถมือสอง',
        description: 'ประกันภัยรถยนต์สำหรับรถยนต์มือสอง',
      },
      {
        insurer: muangThai,
        category: motorCategory,
        planCode: 'MOTOR-014',
        name: 'ประกันภัยรถยนต์ไม่ระบุผู้ขับขี่',
        description: 'ประกันภัยรถยนต์ที่ไม่ระบุรายชื่อผู้ขับขี่',
      },
      {
        insurer: bangkok,
        category: motorCategory,
        planCode: 'MOTOR-015',
        name: 'ประกันภัยรถยนต์เชิงพาณิชย์',
        description: 'ประกันภัยสำหรับรถยนต์ที่ใช้ในเชิงพาณิชย์',
      },
      {
        insurer: aia,
        category: motorCategory,
        planCode: 'MOTOR-016',
        name: 'ประกันภัยรถยนต์สำหรับรถใหม่',
        description: 'ประกันภัยรถยนต์สำหรับรถยนต์ใหม่',
      },

      // ==========================================
      // HEALTH: ประกันสุขภาพ (12 Plans)
      // ==========================================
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
      {
        insurer: muangThai,
        category: healthCategory,
        planCode: 'HEALTH-005',
        name: 'ประกันสุขภาพผู้ป่วยนอก',
        description: 'ประกันสุขภาพที่เน้นความคุ้มครองผู้ป่วยนอก',
      },
      {
        insurer: bangkok,
        category: healthCategory,
        planCode: 'HEALTH-006',
        name: 'ประกันสุขภาพผู้สูงอายุ',
        description: 'ประกันสุขภาพสำหรับผู้สูงอายุ',
      },
      {
        insurer: aia,
        category: healthCategory,
        planCode: 'HEALTH-007',
        name: 'ประกันสุขภาพเด็ก',
        description: 'ประกันสุขภาพสำหรับเด็กและเยาวชน',
      },
      {
        insurer: muangThai,
        category: healthCategory,
        planCode: 'HEALTH-008',
        name: 'ประกันสุขภาพโรคร้ายแรง',
        description: 'ความคุ้มครองกรณีตรวจพบโรคร้ายแรง',
      },
      {
        insurer: bangkok,
        category: healthCategory,
        planCode: 'HEALTH-009',
        name: 'ประกันสุขภาพแบบรายปี',
        description: 'ประกันสุขภาพที่ให้ความคุ้มครองตามระยะเวลารายปี',
      },
      {
        insurer: aia,
        category: healthCategory,
        planCode: 'HEALTH-010',
        name: 'ประกันสุขภาพสำหรับวัยทำงาน',
        description: 'ประกันสุขภาพสำหรับผู้ที่อยู่ในวัยทำงาน',
      },
      {
        insurer: muangThai,
        category: healthCategory,
        planCode: 'HEALTH-011',
        name: 'ประกันสุขภาพแบบครอบคลุม',
        description: 'ประกันสุขภาพที่รวมความคุ้มครองหลายด้าน',
      },
      {
        insurer: bangkok,
        category: healthCategory,
        planCode: 'HEALTH-012',
        name: 'ประกันสุขภาพสำหรับนักศึกษา',
        description: 'ประกันสุขภาพสำหรับนักเรียนและนักศึกษา',
      },

      // ==========================================
      // LIFE: ประกันชีวิต (8 Plans)
      // ==========================================
      {
        insurer: aia,
        category: lifeCategory,
        planCode: 'LIFE-001',
        name: 'ประกันชีวิตแบบตลอดชีพ',
        description: 'ประกันชีวิตที่ให้ความคุ้มครองชีวิตระยะยาว',
      },
      {
        insurer: muangThai,
        category: lifeCategory,
        planCode: 'LIFE-002',
        name: 'ประกันชีวิตแบบชั่วระยะเวลา',
        description: 'ประกันชีวิตที่ให้ความคุ้มครองภายในระยะเวลาที่กำหนด',
      },
      {
        insurer: bangkok,
        category: lifeCategory,
        planCode: 'LIFE-003',
        name: 'ประกันชีวิตแบบสะสมทรัพย์',
        description: 'ประกันชีวิตที่ผสมผสานความคุ้มครองและการออมเงิน',
      },
      {
        insurer: aia,
        category: lifeCategory,
        planCode: 'LIFE-004',
        name: 'ประกันชีวิตเพื่อครอบครัว',
        description: 'ประกันชีวิตเพื่อสร้างหลักประกันทางการเงินให้แก่ครอบครัว',
      },
      {
        insurer: muangThai,
        category: lifeCategory,
        planCode: 'LIFE-005',
        name: 'ประกันชีวิตสำหรับวัยทำงาน',
        description: 'ประกันชีวิตสำหรับผู้ที่ต้องการวางแผนความมั่นคงทางการเงิน',
      },
      {
        insurer: bangkok,
        category: lifeCategory,
        planCode: 'LIFE-006',
        name: 'ประกันชีวิตสำหรับผู้สูงอายุ',
        description: 'ประกันชีวิตสำหรับผู้สูงอายุ',
      },
      {
        insurer: aia,
        category: lifeCategory,
        planCode: 'LIFE-007',
        name: 'ประกันชีวิตเพื่อการศึกษา',
        description: 'ประกันชีวิตสำหรับการวางแผนค่าใช้จ่ายด้านการศึกษา',
      },
      {
        insurer: muangThai,
        category: lifeCategory,
        planCode: 'LIFE-008',
        name: 'ประกันชีวิตแบบบำนาญ',
        description: 'ประกันชีวิตที่ออกแบบเพื่อวางแผนรายได้หลังเกษียณ',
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
