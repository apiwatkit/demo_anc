import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
  Search,
  ShieldCheck,
} from "lucide-react";

import FilterSidebar from "./components/FilterSidebar";
import PlanCard from "./components/PlanCard";
import CartSummary from "./components/CartSummary";

import { useCart } from "./contexts/CartContext";
import { getPlans, type PlanFilters } from "./services/plansApi";
import type { Plan } from "./types/plan";

const PAGE_SIZE = 10;

export default function App() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);

  const [category, setCategory] = useState("");
  const [insurer, setInsurer] = useState("");
  const [selectedCoverages, setSelectedCoverages] = useState<string[]>([]);
  const [age, setAge] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [retryKey, setRetryKey] = useState(0);

  // Cart Context
  const { cartItems, addToCart, removeFromCart } = useCart();

  const filters: PlanFilters = {
    category,
    insurer,
    coverage: selectedCoverages,
    age,
    page,
    limit: PAGE_SIZE,
  };

  // Fetch Plans
  useEffect(() => {
    const controller = new AbortController();

    setLoading(true);
    setError("");

    getPlans(filters, controller.signal)
      .then((result) => {
        setPlans(result.items);
        setTotal(result.total);
        setTotalPages(Math.max(1, result.totalPages));
      })
      .catch((err: Error) => {
        if (err.name !== "AbortError") {
          setError(err.message || "เกิดข้อผิดพลาดในการโหลดข้อมูล");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [category, insurer, selectedCoverages, age, page, retryKey]);

  // Categories
  const categories = useMemo(
    () =>
      Array.from(
        new Map(plans.map((p) => [p.category.id, p.category])).values(),
      ),
    [plans],
  );

  // Insurers
  const insurers = useMemo(
    () =>
      Array.from(new Map(plans.map((p) => [p.insurer.id, p.insurer])).values()),
    [plans],
  );

  // Coverages
  const coverages = useMemo(
    () =>
      Array.from(
        new Map(
          plans.flatMap((plan) =>
            (plan.coverages ?? []).map((coverage) => [
              coverage.id,
              {
                id: coverage.id,
                name: coverage.name,
              },
            ]),
          ),
        ).values(),
      ),
    [plans],
  );

  // Filter Handlers
  const changeFilter = (setter: (value: string) => void) => (value: string) => {
    setter(value);
    setPage(1);
  };

  const toggleCoverage = (value: string) => {
    setSelectedCoverages((current) =>
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value],
    );

    setPage(1);
  };

  const resetFilters = () => {
    setCategory("");
    setInsurer("");
    setSelectedCoverages([]);
    setAge("");
    setPage(1);
  };

  // Cart Handler
  const toggleCart = (plan: Plan) => {
    const exists = cartItems.some((item) => item.id === plan.id);

    if (exists) {
      removeFromCart(plan.id);
    } else {
      addToCart(plan);
    }
  };

  // Continue
  const handleContinue = () => {
    setNotice(
      "เลือกแผนประกันเรียบร้อยแล้ว ขั้นตอนถัดไปสามารถเชื่อมต่อกับ Create Order API ได้",
    );

    window.setTimeout(() => setNotice(""), 5000);
  };

  // Selected Plan IDs
  const selectedIds = useMemo(
    () => new Set(cartItems.map((item) => item.id)),
    [cartItems],
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white">
              <ShieldCheck size={23} />
            </span>

            <span>
              <span className="block text-base font-extrabold tracking-tight text-slate-900">
                ANC <span className="text-brand-600">INSURANCE</span>
              </span>

              <span className="block text-[10px] font-medium tracking-[0.18em] text-slate-400">
                INSURANCE MARKETPLACE
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-2 text-sm text-slate-500 sm:flex">
            <span className="font-semibold text-brand-600">
              01 เลือกแผนประกัน
            </span>

            <ArrowRight size={14} />

            <span>02 ข้อมูลผู้เอาประกัน</span>

            <ArrowRight size={14} />

            <span>03 ชำระเงิน</span>
          </div>

          <div className="flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600">
            <HeartHandshake size={15} className="text-brand-600" />
            ประกันที่ใช่สำหรับคุณ
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        {/* Hero */}
        <section className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-[#102d68] via-[#17449a] to-[#2563eb] px-6 py-8 text-white sm:px-9 sm:py-10">
          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-blue-100">
              เลือกความคุ้มครองที่เหมาะกับคุณ
            </span>

            <h1 className="mt-4 text-2xl font-bold leading-tight sm:text-3xl">
              ค้นหาแผนประกันที่ตอบโจทย์
              <br className="hidden sm:block" /> ในแบบที่คุณต้องการ
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100 sm:text-base">
              เปรียบเทียบความคุ้มครองและเบี้ยประกันจากหลากหลายบริษัท
              เลือกแผนที่ใช่ได้ในที่เดียว
            </p>
          </div>

          <div className="pointer-events-none absolute -right-10 -top-24 h-80 w-80 rounded-full border-[36px] border-white/5" />

          <div className="pointer-events-none absolute -bottom-36 right-36 h-72 w-72 rounded-full bg-blue-400/20 blur-3xl" />

          <ShieldCheck className="absolute bottom-7 right-12 hidden h-32 w-32 text-white/10 sm:block" />
        </section>

        {/* Page Title */}
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">
              PLAN CATALOGUE
            </p>

            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              เลือกแผนประกัน
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              ค้นหาและเปรียบเทียบแผนประกันที่เหมาะกับคุณ
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600">
            <Search size={16} className="text-slate-400" />
            พบ <strong className="text-slate-900">{total}</strong> แผนประกัน
          </div>
        </div>

        {/* Notice */}
        {notice && (
          <div className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
            {notice}
          </div>
        )}

        {/* Main Layout */}
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[250px_minmax(0,1fr)_280px]">
          {/* Filter Sidebar */}
          <FilterSidebar
            categories={categories}
            insurers={insurers}
            coverages={coverages}
            category={category}
            insurer={insurer}
            selectedCoverages={selectedCoverages}
            age={age}
            onCategoryChange={changeFilter(setCategory)}
            onInsurerChange={changeFilter(setInsurer)}
            onCoverageChange={toggleCoverage}
            onAgeChange={changeFilter(setAge)}
            onReset={resetFilters}
          />

          {/* Plan List */}
          <section className="min-w-0">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-slate-500">
                รายการแผนประกัน{" "}
                <span className="font-semibold text-slate-800">
                  {plans.length
                    ? `${(page - 1) * PAGE_SIZE + 1}-${(page - 1) * PAGE_SIZE + plans.length}`
                    : "0"}
                </span>{" "}
                จาก {total}
              </p>

              <span className="text-xs text-slate-400">เรียงตามแนะนำ</span>
            </div>

            {/* Loading */}
            {loading ? (
              <div className="grid gap-4">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="h-64 animate-pulse rounded-2xl border border-slate-100 bg-white"
                  />
                ))}
              </div>
            ) : error ? (
              /* Error */
              <div className="rounded-2xl border border-red-200 bg-white p-8 text-center">
                <AlertCircle className="mx-auto mb-3 text-red-500" size={28} />

                <h3 className="font-semibold text-slate-800">
                  ไม่สามารถโหลดแผนประกันได้
                </h3>

                <p className="mt-2 break-words text-sm text-slate-500">
                  {error}
                </p>

                <p className="mt-2 text-xs text-slate-400">
                  ตรวจสอบ Backend URL และ CORS แล้วลองใหม่อีกครั้ง
                </p>

                <button
                  onClick={() => setRetryKey((v) => v + 1)}
                  className="mt-4 rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white"
                >
                  ลองอีกครั้ง
                </button>
              </div>
            ) : plans.length === 0 ? (
              /* Empty */
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
                <Search size={30} className="mx-auto mb-3 text-slate-300" />

                <h3 className="font-semibold text-slate-800">ไม่พบแผนประกัน</h3>

                <p className="mt-1 text-sm text-slate-500">
                  ลองเปลี่ยนตัวกรองหรือ ล้างค่าการค้นหา
                </p>

                <button
                  onClick={resetFilters}
                  className="mt-4 text-sm font-semibold text-brand-600 hover:underline"
                >
                  ล้างตัวกรอง
                </button>
              </div>
            ) : (
              /* Plans */
              <div className="space-y-4">
                {plans.map((plan) => (
                  <PlanCard
                    key={plan.id}
                    plan={plan}
                    selected={selectedIds.has(plan.id)}
                    onToggle={toggleCart}
                  />
                ))}
              </div>
            )}

            {/* Pagination */}
            {!loading && !error && total > 0 && (
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-slate-500">
                  หน้า {page} จาก {totalPages}
                </p>

                <div className="flex items-center gap-1">
                  <button
                    disabled={page <= 1}
                    onClick={() => setPage((v) => Math.max(1, v - 1))}
                    className="page-btn"
                  >
                    <ChevronLeft size={17} />
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1)
                    .slice(Math.max(0, page - 3), Math.max(0, page - 3) + 5)
                    .map((number) => (
                      <button
                        key={number}
                        onClick={() => setPage(number)}
                        className={`page-btn ${
                          page === number ? "active" : ""
                        }`}
                      >
                        {number}
                      </button>
                    ))}

                  <button
                    disabled={page >= totalPages}
                    onClick={() => setPage((v) => Math.min(totalPages, v + 1))}
                    className="page-btn"
                  >
                    <ChevronRight size={17} />
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* Cart Summary */}
          <div className="lg:sticky lg:top-5">
            <CartSummary
              plans={cartItems}
              onRemove={removeFromCart}
              onContinue={handleContinue}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-6">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-4 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <span>© 2026 ANC Insurance. All rights reserved.</span>

          <span>
            ข้อมูลเบี้ยประกันและความคุ้มครองขึ้นอยู่กับเงื่อนไขของบริษัทประกัน
          </span>
        </div>
      </footer>
    </div>
  );
}
