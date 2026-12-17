import { useLocation, useNavigate } from "react-router-dom";
import {
  CheckCircle,
  ClipboardList,
  ShieldCheck,
  UserRound,
  CalendarDays,
  CreditCard,
  ArrowLeft,
} from "lucide-react";

import type { OrderResponse } from "../types/order";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

function formatCurrency(value: string | number) {
  return Number(value).toLocaleString("th-TH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function formatDate(value: string) {
  return new Date(value).toLocaleString("th-TH", {
    dateStyle: "long",
    timeStyle: "short",
  });
}

function formatBirthDate(value: string) {
  if (!value) return "-";

  return new Date(value).toLocaleDateString("th-TH", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function OrderSummary() {
  const location = useLocation();
  const navigate = useNavigate();

  const order = location.state?.order as OrderResponse | undefined;

  if (!order) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header currentStep={3} />

        <main className="mx-auto flex min-h-[60vh] max-w-xl items-center justify-center px-4 py-16">
          <div className="w-full rounded-2xl bg-white p-8 text-center shadow-sm">
            <ClipboardList className="mx-auto mb-4 h-14 w-14 text-gray-400" />

            <h1 className="text-xl font-bold text-gray-900">
              ไม่พบข้อมูลคำสั่งซื้อ
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              กรุณาสร้างคำสั่งซื้ออีกครั้งเพื่อดูรายละเอียด
            </p>

            <button
              onClick={() => navigate("/")}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              <ArrowLeft size={18} />
              กลับไปเลือกแผนประกัน
            </button>
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header currentStep={3} />

      <main className="mx-auto max-w-5xl space-y-6 px-4 py-8">
        {/* Success */}
        <section className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-50">
              <CheckCircle className="h-10 w-10 text-green-500" />
            </div>

            <h1 className="mt-4 text-2xl font-bold text-gray-900">
              สั่งซื้อประกันภัยสำเร็จ
            </h1>

            <p className="mt-2 text-gray-500">
              ระบบได้รับคำสั่งซื้อของคุณเรียบร้อยแล้ว
            </p>

            <div className="mx-auto mt-6 max-w-md rounded-xl bg-blue-50 p-5">
              <p className="text-sm text-gray-500">เลขที่คำสั่งซื้อ</p>

              <p className="mt-2 break-all text-xl font-bold text-blue-700">
                {order.orderNo}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-400">
              <CalendarDays size={16} />
              วันที่สั่งซื้อ: {formatDate(order.orderedAt)}
            </div>
          </div>
        </section>

        {/* Buyer */}
        <section className="rounded-2xl bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-2 border-b border-gray-100 pb-4">
            <UserRound className="h-5 w-5 text-blue-600" />

            <h2 className="text-lg font-bold text-gray-900">ข้อมูลผู้ซื้อ</h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Info label="ชื่อ-นามสกุล">
              {order.buyer.firstName} {order.buyer.lastName}
            </Info>

            <Info label="อีเมล">{order.buyer.email}</Info>

            <Info label="เบอร์โทรศัพท์">{order.buyer.phone}</Info>

            <Info label="ที่อยู่จัดส่งเอกสาร">{order.shippingAddress}</Info>
          </div>
        </section>

        {/* Plans */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-blue-600" />

            <h2 className="text-lg font-bold text-gray-900">
              รายละเอียดแผนประกัน
            </h2>

            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
              {order.items.length} รายการ
            </span>
          </div>

          {order.items.map((item, index) => (
            <section
              key={`${item.planId}-${index}`}
              className="overflow-hidden rounded-2xl bg-white shadow-sm"
            >
              {/* Plan Header */}
              <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center">
                <div>
                  <p className="mb-1 text-xs font-medium text-blue-600">
                    แผนประกัน #{index + 1}
                  </p>

                  <h3 className="text-lg font-bold text-gray-900">
                    {item.planName}
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    บริษัทประกัน: {item.insurerName}
                  </p>
                </div>

                <div className="rounded-xl bg-blue-50 px-5 py-3 sm:text-right">
                  <p className="text-sm text-gray-500">เบี้ยประกัน</p>

                  <p className="text-xl font-bold text-blue-700">
                    ฿{formatCurrency(item.premiumSnapshot)}
                  </p>
                </div>
              </div>

              {/* Insured Persons */}
              <div className="p-5">
                <div className="mb-4 flex items-center justify-between">
                  <h4 className="font-semibold text-gray-800">ผู้เอาประกัน</h4>

                  <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">
                    {item.insuredPersons.length} คน
                  </span>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {item.insuredPersons.map((person, personIndex) => (
                    <div
                      key={`${person.nationalId}-${personIndex}`}
                      className="rounded-xl border border-gray-100 bg-slate-50 p-4"
                    >
                      <div className="mb-3 flex items-center gap-2">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100">
                          <UserRound className="h-5 w-5 text-blue-600" />
                        </div>

                        <div>
                          <p className="text-xs text-gray-400">
                            ผู้เอาประกัน #{personIndex + 1}
                          </p>

                          <p className="font-semibold text-gray-900">
                            {person.firstName} {person.lastName}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-3 border-t border-gray-200 pt-3">
                        <Info label="เลขบัตรประชาชน">{person.nationalId}</Info>

                        <Info label="วันเกิด">
                          {formatBirthDate(person.dateOfBirth)}
                        </Info>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          ))}
        </section>

        {/* Total */}
        <section className="rounded-2xl bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <CreditCard className="h-6 w-6 text-blue-600" />

            <h2 className="text-lg font-bold text-gray-900">สรุปคำสั่งซื้อ</h2>
          </div>

          <div className="mt-5 space-y-3">
            <div className="flex justify-between text-sm text-gray-600">
              <span>จำนวนแผนประกัน</span>
              <span>{order.items.length} รายการ</span>
            </div>

            <div className="flex justify-between text-sm text-gray-600">
              <span>จำนวนผู้เอาประกัน</span>
              <span>
                {order.items.reduce(
                  (total, item) => total + item.insuredPersons.length,
                  0,
                )}{" "}
                คน
              </span>
            </div>

            <div className="border-t border-gray-100 pt-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-lg font-bold text-gray-900">
                    ยอดรวมทั้งสิ้น
                  </p>

                  <p className="mt-1 text-xs text-gray-400">
                    สถานะคำสั่งซื้อ: {order.status}
                  </p>
                </div>

                <p className="text-2xl font-bold text-blue-700">
                  ฿{formatCurrency(order.totalPremium)}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Back Button */}
        <div className="pb-6 text-center">
          <button
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <ArrowLeft size={18} />
            กลับไปหน้าเลือกแผนประกัน
          </button>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function Info({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-w-0">
      <p className="text-xs font-medium text-gray-400">{label}</p>

      <div className="mt-1 break-words text-sm font-medium text-gray-800">
        {children || "-"}
      </div>
    </div>
  );
}
