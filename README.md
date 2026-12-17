## 1. Backend Installation & Setup

### 1.1 เข้าไปยัง Backend Directory

```bash
cd backend
```

## 1.2 Install Dependencies

```bash
npm install
```

## 1.3 Environment Configuration

สร้างไฟล์ `.env` ใน Backend Directory

````env
NODE_ENV=localhost

PORT=3000

DB_HOST=your_host
DB_PORT=your_port
DB_USER=your_user
DB_PASSWORD=your_password
DB_NAME=your_database

## 1.4 Database Migration

ทำการ Migration เพื่อสร้าง Database Structure

```bash
npm run migration:create
npm run migration:up
````

## 1.5 Seed Initial Data

เพิ่มข้อมูลเริ่มต้นสำหรับระบบ

```bash
npm run db:seed
```

## 1.6 Run Backend Server

```bash
npm run start:dev
```

เข้าใช้งานได้ที่

```text
http://localhost:3000
```

## 2. Frontend Installation & Setup

### 2.1 เข้าไปยัง Frontend Directory

เปิด Terminal ใหม่ แล้วรันคำสั่ง

```bash
cd frontend
```

### 2.2 Install Dependencies

```bash
npm install
```

### 1.3 Environment Configuration

สร้างไฟล์ `.env` ใน Frontend Directory

```env
VITE_API_BASE_URL=http://localhost:3000/api
VITE_PLANS_ENDPOINT=/plans
VITE_ORDERS_ENDPOINT=/orders
ADMIN_ORDERS_ENDPOINT=/admin/orders
```

### 1.4 Run Frontend Server

```bash
npm run dev
```

เข้าใช้งานได้ที่

```text
http://localhost:5173
```

## 3. Application Features

### 3.1 Insurance Plan Selection

หน้าสำหรับเลือกแผนประกัน โดยสามารถ

- แสดงรายการแผนประกัน
- ค้นหาและ Filter แผนประกัน
- Filter ตามประเภทประกัน
- Filter ตามบริษัทประกัน
- Filter ตามความคุ้มครอง
- เพิ่มแผนประกันลงตะกร้า
- เลือกแผนประกันได้หลายรายการ

**Screenshot:**

![Plan Selection](docs/images/01-plan-selection.png)

### 3.2 Shopping Cart & Checkout

หน้าสำหรับจัดการรายการแผนประกันที่เลือก โดยสามารถ

- ตรวจสอบรายการแผนประกันในตะกร้า
- เพิ่มหรือลบผู้เอาประกันในแต่ละแผน
- กรอกข้อมูลผู้ซื้อ
- กรอกข้อมูลผู้เอาประกัน
- ระบุผู้รับผลประโยชน์
- ตรวจสอบราคาและยอดรวมก่อนยืนยันคำสั่งซื้อ

**Screenshot:**

![Checkout](docs/images/02-checkout.png)

### 3.3 Order Summary

หน้าสรุปรายละเอียดคำสั่งซื้อหลังจากสร้าง Order สำเร็จ โดยแสดง

- หมายเลขคำสั่งซื้อ
- ข้อมูลผู้ซื้อ
- รายการแผนประกัน
- ข้อมูลผู้เอาประกัน
- ข้อมูลผู้รับผลประโยชน์
- ยอดรวมคำสั่งซื้อ

**Screenshot:**

![Order Summary](docs/images/03-order-summary.png)

### 3.4 Admin Order Management

หน้าสำหรับ Admin ใช้ตรวจสอบรายการคำสั่งซื้อ โดยสามารถ

- แสดงรายการคำสั่งซื้อทั้งหมด
- ตรวจสอบหมายเลขคำสั่งซื้อ
- ตรวจสอบข้อมูลผู้ซื้อ
- ตรวจสอบรายละเอียดแผนประกัน
- ตรวจสอบข้อมูลผู้เอาประกัน
- ตรวจสอบยอดคำสั่งซื้อ

**Screenshot:**

![Admin Order List](docs/images/04-admin-order-list.png)

## 4. Screenshots Directory

สร้างโฟลเดอร์สำหรับเก็บภาพหน้าจอ

```text
docs/
└── images/
    ├── 01-plan-selection.png
    ├── 02-checkout.png
    ├── 03-order-summary.png
    └── 04-admin-order-list.png
```

## 5. Notes

- ห้าม Commit ไฟล์ `.env` ที่มีข้อมูล Credentials ลง Git Repository
- ตรวจสอบ Dependencies และ Scripts ให้ตรงกับ `package.json` ของแต่ละส่วน
- ตรวจสอบ Database Configuration ก่อน Migration และ Seed ข้อมูล
- Backend และ Frontend ต้องทำงานพร้อมกันเพื่อให้ระบบใช้งานได้สมบูรณ์
