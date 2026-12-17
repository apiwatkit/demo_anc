import { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';
import { Category } from '../../entities/category.entity';

export class CategorySeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    const categories = [
      {
        code: 'MOTOR',
        name: 'ประกันภัยรถยนต์',
      },
      {
        code: 'HEALTH',
        name: 'ประกันสุขภาพ',
      },
      {
        code: 'LIFE',
        name: 'ประกันชีวิต',
      },
    ];

    for (const category of categories) {
      const exists = await em.findOne(Category, {
        code: category.code,
      });

      if (!exists) {
        em.create(Category, category);
      }
    }

    await em.flush();
  }
}
