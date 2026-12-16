import { Module } from '@nestjs/common';
import { MikroOrmModule } from '@mikro-orm/nestjs';

import { ConfigModule } from './config.module';

import mikroOrmConfig from '../configuration/mikro-orm.config';
import { PlansModule } from './plans/plans.module';

@Module({
  imports: [ConfigModule, MikroOrmModule.forRoot(mikroOrmConfig), PlansModule],
})
export class AppModule {}
