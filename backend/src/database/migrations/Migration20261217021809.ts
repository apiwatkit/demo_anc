import { Migration } from '@mikro-orm/migrations';

export class Migration20261217021809 extends Migration {

  override name = 'Migration20261217021809';

  override up(): void | Promise<void> {
    this.addSql(`drop table if exists \`order_status_history\`;`);
  }

  override down(): void | Promise<void> {
    this.addSql(`create table \`order_status_history\` (\`changed_at\` datetime not null, \`id\` int unsigned not null auto_increment primary key, \`new_status\` enum('placed_order','paid','policy_issued','cancelled') not null, \`old_status\` enum('placed_order','paid','policy_issued','cancelled') null, \`order_id\` int unsigned not null, \`remark\` text null) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`order_status_history\` add index \`order_status_history_order_id_index\` (\`order_id\`);`);

    this.addSql(`alter table \`order_status_history\` add constraint \`order_status_history_order_id_foreign\` foreign key (\`order_id\`) references \`orders\` (\`id\`);`);
  }

}
