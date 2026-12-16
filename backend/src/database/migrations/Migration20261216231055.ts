import { Migration } from '@mikro-orm/migrations';

export class Migration20261216231055 extends Migration {

  override name = 'Migration20261216231055';

  override up(): void | Promise<void> {
    this.addSql(`alter table \`orders\` add \`total_premium\` numeric(15,2) not null default '0.00';`);
  }

  override down(): void | Promise<void> {
    this.addSql(`alter table \`orders\` drop column \`total_premium\`;`);
  }

}
