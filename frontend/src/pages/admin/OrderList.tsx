import { useEffect, useState } from "react";
import {
  Search,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
} from "lucide-react";

import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";

import { getAdminOrders } from "../../services/adminOrdersApi";
import type { AdminOrder, AdminOrderQuery } from "../../types/admin-order";

const PAGE_SIZE = 10;

// ปรับค่าให้ตรงกับ OrderStatus enum ใน Backend
const STATUS_OPTIONS = [
  { value: "PLACED_ORDER", label: "รอชำระเงิน" },
  { value: "PAID", label: "ชำระเงินแล้ว" },
  { value: "CANCELLED", label: "ยกเลิก" },
];

const STATUS_LABELS: Record<string, string> = {
  PLACED_ORDER: "รอชำระเงิน",
  PAID: "ชำระเงินแล้ว",
  CANCELLED: "ยกเลิก",
};

function formatCurrency(value: string) {
  return Number(value).toLocaleString("th-TH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function formatDate(value: string | null) {
  if (!value) return "-";

  return new Date(value).toLocaleString("th-TH", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function getStatusStyle(status: string) {
  switch (status) {
    case "PAID":
      return "bg-green-100 text-green-700";
    case "CANCELLED":
      return "bg-red-100 text-red-700";
    default:
      return "bg-yellow-100 text-yellow-700";
  }
}

export default function OrderList() {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [searchInput, setSearchInput] = useState("");
  const [statusInput, setStatusInput] = useState("");
  const [dateFromInput, setDateFromInput] = useState("");
  const [dateToInput, setDateToInput] = useState("");

  const [filters, setFilters] = useState<AdminOrderQuery>({
    page: 1,
    limit: PAGE_SIZE,
  });

  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  async function fetchOrders() {
    try {
      setLoading(true);
      setError("");

      const response = await getAdminOrders(filters);

      setOrders(response.data);
      setTotal(response.meta.total);
      setTotalPages(response.meta.totalPages);
    } catch (err) {
      console.error("Fetch admin orders error:", err);
      setError("ไม่สามารถโหลดรายการคำสั่งซื้อได้");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchOrders();
  }, [filters]);

  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setFilters({
      search: searchInput.trim() || undefined,
      status: statusInput || undefined,
      paymentDateFrom: dateFromInput || undefined,
      paymentDateTo: dateToInput || undefined,
      page: 1,
      limit: PAGE_SIZE,
    });
  }

  function handleReset() {
    setSearchInput("");
    setStatusInput("");
    setDateFromInput("");
    setDateToInput("");

    setFilters({
      page: 1,
      limit: PAGE_SIZE,
    });
  }

  function changePage(page: number) {
    if (page < 1 || page > totalPages) return;

    setFilters((prev) => ({
      ...prev,
      page,
    }));
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
            <ShoppingBag size={24} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              รายการคำสั่งซื้อ
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              จัดการและตรวจสอบรายการสั่งซื้อประกันภัย
            </p>
          </div>
        </div>

        {/* Filters */}
        <form
          onSubmit={handleSearch}
          className="mb-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
        >
          <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                ค้นหาคำสั่งซื้อ
              </label>

              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="เลข Order หรือชื่อผู้ซื้อ"
                  className="w-full rounded-xl border border-gray-300 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                สถานะ
              </label>

              <select
                value={statusInput}
                onChange={(e) => setStatusInput(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
              >
                <option value="">ทุกสถานะ</option>

                {STATUS_OPTIONS.map((status) => (
                  <option key={status.value} value={status.value}>
                    {status.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                วันที่ชำระเงิน ตั้งแต่
              </label>

              <input
                type="date"
                value={dateFromInput}
                onChange={(e) => setDateFromInput(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                ถึงวันที่
              </label>

              <input
                type="date"
                value={dateToInput}
                onChange={(e) => setDateToInput(e.target.value)}
                min={dateFromInput || undefined}
                className="w-full rounded-xl border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="flex flex-wrap justify-end gap-2">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 rounded-xl border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
            >
              <RefreshCw size={16} />
              ล้างตัวกรอง
            </button>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              <Search size={16} />
              ค้นหา
            </button>
          </div>
        </form>

        {/* Order Table */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
            <h2 className="font-semibold text-gray-900">รายการทั้งหมด</h2>

            <span className="text-sm text-gray-500">
              ทั้งหมด {total.toLocaleString("th-TH")} รายการ
            </span>
          </div>

          {error && (
            <div className="m-5 rounded-xl bg-red-50 p-4 text-sm text-red-600">
              {error}
              <button
                type="button"
                onClick={fetchOrders}
                className="ml-2 font-semibold underline"
              >
                ลองอีกครั้ง
              </button>
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-5 py-4 font-semibold">เลขที่คำสั่งซื้อ</th>
                  <th className="px-5 py-4 font-semibold">ผู้ซื้อ</th>
                  <th className="px-5 py-4 font-semibold">วันที่สั่งซื้อ</th>
                  <th className="px-5 py-4 font-semibold">วันที่ชำระเงิน</th>
                  <th className="px-5 py-4 text-right font-semibold">
                    เบี้ยประกันรวม
                  </th>
                  <th className="px-5 py-4 text-center font-semibold">สถานะ</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {loading ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-5 py-12 text-center text-gray-500"
                    >
                      กำลังโหลดข้อมูล...
                    </td>
                  </tr>
                ) : orders.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-5 py-12 text-center text-gray-500"
                    >
                      ไม่พบรายการคำสั่งซื้อ
                    </td>
                  </tr>
                ) : (
                  orders.map((order) => (
                    <tr key={order.id} className="transition hover:bg-gray-50">
                      <td className="px-5 py-4 font-semibold text-blue-700">
                        {order.orderNo}
                      </td>

                      <td className="px-5 py-4">
                        <div className="font-medium text-gray-900">
                          {order.buyer.firstName} {order.buyer.lastName}
                        </div>
                        <div className="mt-1 text-xs text-gray-500">
                          {order.buyer.email}
                        </div>
                        <div className="mt-1 text-xs text-gray-500">
                          {order.buyer.phone}
                        </div>
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {formatDate(order.orderedAt)}
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {formatDate(order.paidAt)}
                      </td>

                      <td className="px-5 py-4 text-right font-semibold text-gray-900">
                        ฿{formatCurrency(order.totalPremium)}
                      </td>

                      <td className="px-5 py-4 text-center">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                            order.status,
                          )}`}
                        >
                          {STATUS_LABELS[order.status] ?? order.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 px-5 py-4">
            <p className="text-sm text-gray-500">
              หน้า {filters.page ?? 1} จาก {Math.max(totalPages, 1)}
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={(filters.page ?? 1) <= 1 || loading}
                onClick={() => changePage((filters.page ?? 1) - 1)}
                className="rounded-lg border border-gray-300 p-2 text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={18} />
              </button>

              <span className="min-w-8 text-center text-sm font-medium">
                {filters.page ?? 1}
              </span>

              <button
                type="button"
                disabled={(filters.page ?? 1) >= totalPages || loading}
                onClick={() => changePage((filters.page ?? 1) + 1)}
                className="rounded-lg border border-gray-300 p-2 text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
