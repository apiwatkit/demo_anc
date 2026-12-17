## 1. Database ER Diagram

```mermaid
erDiagram
    categories {
        int id PK
        varchar code UK
        varchar name
    }

    insurers {
        int id PK
        varchar name
        datetime created_at
        datetime updated_at
    }

    coverages {
        int id PK
        varchar name
        text description
        datetime created_at
    }

    insurance_plans {
        int id PK
        int insurer_id FK
        int category_id FK
        varchar plan_code UK
        varchar name
        text description
        boolean is_active
        datetime created_at
        datetime updated_at
    }

    plan_coverages {
        int id PK
        int plan_id FK
        int coverage_id FK
        decimal sum_insured
        datetime created_at
    }

    plan_premiums {
        int id PK
        int plan_id FK
        int min_age
        int max_age
        decimal premium
        datetime effective_from
        date effective_to
        datetime created_at
    }

    orders {
        int id PK
        varchar order_no UK
        varchar buyer_first_name
        varchar buyer_last_name
        varchar email
        varchar phone
        text shipping_address
        enum status
        datetime ordered_at
        datetime paid_at
        datetime cancelled_at
        decimal total_premium
        datetime created_at
        datetime updated_at
    }

    order_items {
        int id PK
        int order_id FK
        int plan_id FK
        varchar plan_name_snapshot
        varchar insurer_name_snapshot
        decimal premium_snapshot
        datetime created_at
    }

    insureds {
        int id PK
        varchar national_id UK
        varchar first_name
        varchar last_name
        datetime date_of_birth
        datetime created_at
        datetime updated_at
    }

    insured_persons {
        int id PK
        int order_item_id FK
        int insured_id FK
        int age_at_purchase
        decimal premium_snapshot
        datetime created_at
    }

    %% Insurance Plan Relationships
    insurers ||--o{ insurance_plans : provides
    categories ||--o{ insurance_plans : categorizes

    %% Plan Configuration Relationships
    insurance_plans ||--o{ plan_coverages : has
    coverages ||--o{ plan_coverages : includes
    insurance_plans ||--o{ plan_premiums : defines

    %% Order Relationships
    orders ||--|{ order_items : contains
    insurance_plans ||--o{ order_items : selected_in

    %% Insured Person Relationships
    order_items ||--o{ insured_persons : covers
    insureds ||--o{ insured_persons : insured_in
```

## 2. Relationship Design

### 2.1 One-to-Many (1:N)

ความสัมพันธ์แบบ One-to-Many คือข้อมูลหนึ่งรายการในตารางต้นทางสามารถเชื่อมโยงกับข้อมูลหลายรายการในตารางปลายทาง โดยใช้ Foreign Key ในตารางปลายทางเพื่ออ้างอิงข้อมูลต้นทาง

| Parent Table    | Child Table     | Foreign Key | Description                               |
| --------------- | --------------- | ----------- | ----------------------------------------- |
| insurers        | insurance_plans | insurer_id  | บริษัทประกันหนึ่งแห่งมีหลายแผนประกัน      |
| categories      | insurance_plans | category_id | หมวดหมู่หนึ่งมีหลายแผนประกัน              |
| insurance_plans | plan_premiums   | plan_id     | แผนประกันหนึ่งมีหลายช่วงอายุและอัตราเบี้ย |
| orders          | order_items     | order_id    | หนึ่ง Order ประกอบด้วยหลายรายการแผนประกัน |
| insurance_plans | order_items     | plan_id     | แผนประกันหนึ่งสามารถถูกซื้อได้หลาย Order  |

### 2.2 Many-to-Many (M:N)

ความสัมพันธ์แบบ Many-to-Many คือข้อมูลในตารางหนึ่งสามารถเชื่อมโยงกับข้อมูลหลายรายการในอีกตารางหนึ่ง และในทางกลับกันก็เช่นกัน

ระบบใช้ Junction Table เพื่อแยกความสัมพันธ์ Many-to-Many ออกเป็น One-to-Many สองฝั่ง โดยมี Junction Table จำนวน 2 ตาราง ดังนี้

#### 1. plan_coverages

เชื่อมความสัมพันธ์ระหว่าง insurance_plans และ coverages

- แผนประกันหนึ่งแผนสามารถมีความคุ้มครองได้หลายรายการ
- ความคุ้มครองหนึ่งรายการสามารถนำไปใช้กับหลายแผนประกันได้

ข้อมูลที่เก็บใน Junction Table:

| Column      | Description                                   |
| ----------- | --------------------------------------------- |
| id          | Primary Key                                   |
| plan_id     | Foreign Key อ้างอิง insurance_plans           |
| coverage_id | Foreign Key อ้างอิง coverages                 |
| sum_insured | จำนวนเงินเอาประกันภัยของความคุ้มครองในแผนนั้น |
| created_at  | วันที่สร้างข้อมูล                             |

เหตุผลในการออกแบบ:
เก็บ sum_insured ไว้ใน plan_coverages เนื่องจากวงเงินความคุ้มครองอาจแตกต่างกันในแต่ละแผน แม้จะเป็นความคุ้มครองประเภทเดียวกัน

กำหนด Unique Constraint ที่ (plan_id, coverage_id) เพื่อป้องกันการเพิ่มความคุ้มครองซ้ำในแผนเดียวกัน

#### 2. insured_persons

เชื่อมความสัมพันธ์ระหว่าง order_items และ insureds

- Order Item หนึ่งรายการสามารถมีผู้เอาประกันหลายคน
- ผู้เอาประกันหนึ่งคนสามารถอยู่ในหลาย Order Item ได้

ข้อมูลที่เก็บใน Junction Table:

| Column           | Description                             |
| ---------------- | --------------------------------------- |
| id               | Primary Key                             |
| order_item_id    | Foreign Key อ้างอิง order_items         |
| insured_id       | Foreign Key อ้างอิง insureds            |
| age_at_purchase  | อายุของผู้เอาประกัน ณ วันที่ซื้อ        |
| premium_snapshot | เบี้ยประกันของผู้เอาประกัน ณ วันที่ซื้อ |
| created_at       | วันที่สร้างข้อมูล                       |

เหตุผลในการออกแบบ:
เก็บ age_at_purchase และ premium_snapshot ไว้ใน insured_persons เนื่องจากข้อมูลเหล่านี้ขึ้นอยู่กับความสัมพันธ์ระหว่างผู้เอาประกันและรายการซื้อประกัน เพื่อรักษาประวัติการซื้อให้ถูกต้อง แม้ข้อมูลอายุหรือเบี้ยประกันจะเปลี่ยนแปลงในอนาคต

กำหนด Unique Constraint ที่ (order_item_id, insured_id) เพื่อป้องกันผู้เอาประกันคนเดิมถูกเพิ่มซ้ำใน Order Item เดียวกัน

---

## 3. Database Constraints

Database Constraints ใช้ควบคุมความถูกต้องของข้อมูลและป้องกันข้อมูลผิดพลาดในระดับ Database

### 3.1 Primary Key (PK)

ทุกตารางกำหนด id เป็น Primary Key ชนิด INT UNSIGNED AUTO_INCREMENT เพื่อระบุข้อมูลแต่ละรายการไม่ให้ซ้ำกัน

### 3.2 Foreign Key (FK)

กำหนด Foreign Key เพื่อรักษาความสัมพันธ์ระหว่างตารางและป้องกันการอ้างอิงข้อมูลที่ไม่มีอยู่จริง

| Table           | Column        | References         |
| --------------- | ------------- | ------------------ |
| insurance_plans | insurer_id    | insurers.id        |
| insurance_plans | category_id   | categories.id      |
| plan_coverages  | plan_id       | insurance_plans.id |
| plan_coverages  | coverage_id   | coverages.id       |
| plan_premiums   | plan_id       | insurance_plans.id |
| order_items     | order_id      | orders.id          |
| order_items     | plan_id       | insurance_plans.id |
| insured_persons | order_item_id | order_items.id     |
| insured_persons | insured_id    | insureds.id        |

### 3.3 Unique Constraint (UK)

กำหนด Unique Constraint เพื่อป้องกันข้อมูลซ้ำ

| Table           | Column(s)                 | Purpose                                      |
| --------------- | ------------------------- | -------------------------------------------- |
| categories      | code                      | ป้องกันรหัสหมวดหมู่ซ้ำ                       |
| insurance_plans | plan_code                 | ป้องกันรหัสแผนประกันซ้ำ                      |
| insureds        | national_id               | ป้องกันเลขบัตรประชาชนซ้ำ                     |
| orders          | order_no                  | ป้องกันเลข Order ซ้ำ                         |
| plan_coverages  | plan_id, coverage_id      | ป้องกัน Coverage ซ้ำในแผนเดียวกัน            |
| insured_persons | order_item_id, insured_id | ป้องกันผู้เอาประกันซ้ำใน Order Item เดียวกัน |

---

## 4. Database Index Design

Index ถูกสร้างขึ้นเพื่อเพิ่มประสิทธิภาพการค้นหาข้อมูล การ JOIN ตาราง และการ Filter ข้อมูลตามเงื่อนไขของ Endpoint

| Table           | Index Column(s)           | Type   | Purpose                             |
| --------------- | ------------------------- | ------ | ----------------------------------- |
| categories      | code                      | UNIQUE | ค้นหาหมวดหมู่ด้วย code              |
| insurance_plans | plan_code                 | UNIQUE | ค้นหาแผนประกันด้วย plan_code        |
| insurance_plans | insurer_id                | INDEX  | JOIN บริษัทประกัน                   |
| insurance_plans | category_id               | INDEX  | Filter ตามหมวดหมู่                  |
| plan_coverages  | plan_id, coverage_id      | UNIQUE | ป้องกัน Coverage ซ้ำ                |
| plan_coverages  | plan_id                   | INDEX  | ค้นหา Coverage ของแผน               |
| plan_coverages  | coverage_id               | INDEX  | ค้นหาแผนจาก Coverage                |
| plan_premiums   | plan_id                   | INDEX  | ค้นหาเบี้ยประกันตามแผน              |
| plan_premiums   | plan_id, min_age, max_age | INDEX  | ค้นหาเบี้ยประกันตามช่วงอายุ         |
| orders          | order_no                  | UNIQUE | ค้นหา Order ด้วย Order Number       |
| order_items     | order_id                  | INDEX  | ค้นหารายการใน Order                 |
| order_items     | plan_id                   | INDEX  | ค้นหา Order ตามแผน                  |
| insureds        | national_id               | UNIQUE | ค้นหาผู้เอาประกันด้วยเลขบัตรประชาชน |
| insured_persons | order_item_id, insured_id | UNIQUE | ป้องกันข้อมูลผู้เอาประกันซ้ำ        |
| insured_persons | order_item_id             | INDEX  | ค้นหาผู้เอาประกันใน Order Item      |
| insured_persons | insured_id                | INDEX  | ค้นหารายการซื้อของผู้เอาประกัน      |

---

## 5. Snapshot Design

ระบบใช้ Snapshot เพื่อรักษาข้อมูล ณ เวลาที่ลูกค้าทำรายการซื้อประกัน

| Table           | Column                | Purpose                                     |
| --------------- | --------------------- | ------------------------------------------- |
| order_items     | plan_name_snapshot    | เก็บชื่อแผนประกัน ณ วันที่ซื้อ              |
| order_items     | insurer_name_snapshot | เก็บชื่อบริษัทประกัน ณ วันที่ซื้อ           |
| order_items     | premium_snapshot      | เก็บเบี้ยประกัน ณ วันที่ซื้อ                |
| insured_persons | age_at_purchase       | เก็บอายุผู้เอาประกัน ณ วันที่ซื้อ           |
| insured_persons | premium_snapshot      | เก็บเบี้ยประกันของผู้เอาประกัน ณ วันที่ซื้อ |

การออกแบบ Snapshot ช่วยให้สามารถแสดงข้อมูล Order ย้อนหลังได้ถูกต้อง แม้ว่าข้อมูลแผนประกัน บริษัทประกัน หรืออัตราเบี้ยประกันจะเปลี่ยนแปลงในอนาคต

---
