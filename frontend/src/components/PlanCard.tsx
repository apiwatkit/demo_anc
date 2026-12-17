import { Check, Plus, ShieldCheck } from "lucide-react";
import type { Plan } from "../types/plan";
import {
  formatCurrency,
  getPlanPremium,
  getRelationName,
} from "../utils/format";

interface PlanCardProps {
  plan: Plan;
  selected: boolean;
  onToggle: (plan: Plan) => void;
}

export default function PlanCard({ plan, selected, onToggle }: PlanCardProps) {
  const coverages = plan.coverages ?? [];
  const premium = getPlanPremium(plan);

  return (
    <article
      className={`rounded-2xl border bg-white p-5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lg ${
        selected ? "border-brand-500 ring-1 ring-brand-100" : "border-slate-200"
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-brand-700">
              {getRelationName(plan.category)}
            </span>

            {plan.plan_code && (
              <span className="text-xs text-slate-400">
                รหัส {plan.plan_code}
              </span>
            )}
          </div>

          <h3 className="text-lg font-bold leading-snug text-slate-900">
            {plan.name}
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            {getRelationName(plan.insurer)}
          </p>
        </div>

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-brand-600">
          <ShieldCheck size={22} />
        </div>
      </div>

      {plan.description && (
        <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-500">
          {plan.description}
        </p>
      )}

      <div className="my-4 border-t border-slate-100" />

      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-sm font-semibold text-slate-800">ความคุ้มครอง</h4>

        <span className="text-xs text-slate-400">
          {coverages.length} รายการ
        </span>
      </div>

      <div className="space-y-2.5">
        {coverages.length ? (
          coverages.slice(0, 4).map((coverage) => {
            const amount = coverage.sum_insured;

            return (
              <div
                key={coverage.id}
                className="flex items-start justify-between gap-3 text-sm"
              >
                <span className="min-w-0 text-slate-600">{coverage.name}</span>

                <span className="shrink-0 font-semibold text-slate-800">
                  {amount
                    ? `${formatCurrency(Number(amount))} บาท`
                    : "ตามเงื่อนไข"}
                </span>
              </div>
            );
          })
        ) : (
          <p className="text-sm text-slate-400">ไม่มีข้อมูลความคุ้มครอง</p>
        )}

        {coverages.length > 4 && (
          <p className="text-xs font-medium text-brand-600">
            และอีก {coverages.length - 4} รายการ
          </p>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-end justify-between gap-3 border-t border-slate-100 pt-4">
        <div>
          <p className="text-xs text-slate-500">เบี้ยประกัน</p>

          <p className="mt-0.5 text-2xl font-extrabold tracking-tight text-brand-700">
            ฿{formatCurrency(premium)}
            <span className="ml-1 text-xs font-normal text-slate-400">
              / ปี
            </span>
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggle(plan)}
          aria-pressed={selected}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
            selected
              ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
              : "bg-blue-600 text-white hover:bg-blue-700"
          }`}
        >
          {selected ? (
            <>
              <Check size={16} />
              เลือกแล้ว
            </>
          ) : (
            <>
              <Plus size={16} />
              เพิ่มลงตะกร้า
            </>
          )}
        </button>
      </div>
    </article>
  );
}
