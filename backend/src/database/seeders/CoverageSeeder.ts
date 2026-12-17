import { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';
import { Coverage } from '../../entities/coverage.entity';

export class CoverageSeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    const coverages = [
      {
        name: 'เสียชีวิตจากอุบัติเหตุ',
        description: 'คุ้มครองกรณีเสียชีวิตจากอุบัติเหตุ',
      },
      {
        name: 'ค่ารักษาพยาบาลจากอุบัติเหตุ',
        description: 'คุ้มครองค่ารักษาพยาบาลที่เกิดจากอุบัติเหตุ',
      },
      {
        name: 'ค่ารักษาพยาบาลผู้ป่วยใน',
        description: 'คุ้มครองค่ารักษาพยาบาลกรณีเข้าพักรักษาตัวในโรงพยาบาล',
      },
      {
        name: 'ค่าห้องพักโรงพยาบาล',
        description: 'คุ้มครองค่าห้องพักผู้ป่วยในต่อวัน',
      },
      {
        name: 'เสียชีวิตทุกกรณี',
        description: 'คุ้มครองกรณีเสียชีวิตตามเงื่อนไขกรมธรรม์',
      },
      {
        name: 'ทุพพลภาพถาวร',
        description: 'คุ้มครองกรณีทุพพลภาพถาวรสิ้นเชิง',
      },
    ];

    for (const coverage of coverages) {
      const exists = await em.findOne(Coverage, {
        name: coverage.name,
      });

      if (!exists) {
        em.create(Coverage, coverage);
      }
    }

    await em.flush();
  }
}
