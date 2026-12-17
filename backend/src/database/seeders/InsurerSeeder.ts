import { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';

import { Insurer } from '../../entities/insurer.entity';

export class InsurerSeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    const insurers = [
      { name: 'บริษัท เอไอเอ จำกัด' },
      { name: 'บริษัท เมืองไทยประกันภัย จำกัด' },
      { name: 'บริษัท กรุงเทพประกันภัย จำกัด' },
    ];

    for (const insurer of insurers) {
      const exists = await em.findOne(Insurer, {
        name: insurer.name,
      });

      if (!exists) {
        em.create(Insurer, insurer);
      }
    }

    await em.flush();
  }
}
