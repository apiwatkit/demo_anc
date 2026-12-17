import { ShoppingBag, Trash2 } from "lucide-react";
import type { Plan } from "../types/plan";
import { formatCurrency, getPlanPremium } from "../utils/format";

interface CartSummaryProps {
  plans: Plan[];
  onRemove: (id: Plan["id"]) => void;
  onContinue: () => void;
}

export default function CartSummary({
  plans,
  onRemove,
  onContinue,
}: CartSummaryProps) {
  const total = plans.reduce(
    (sum, plan) => sum + Number(getPlanPremium(plan) || 0),
    0,
  );
  return (
    <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2 font-bold text-slate-900">
          <ShoppingBag size={18} className="text-brand-600" /> แผนประกันที่เลือก
        </div>
        <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-bold text-brand-700">
          {plans.length}
        </span>
      </div>
      {plans.length === 0 ? (
        <div className="rounded-xl bg-slate-50 px-4 py-7 text-center">
          <ShoppingBag size={25} className="mx-auto mb-2 text-slate-300" />
          <p className="text-sm font-medium text-slate-500">
            ยังไม่มีแผนในตะกร้า
          </p>
          <p className="mt-1 text-xs text-slate-400">
            เลือกแผนที่สนใจเพื่อเปรียบเทียบ
          </p>
        </div>
      ) : (
        <div className="max-h-64 space-y-3 overflow-y-auto pr-1">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className="flex items-start justify-between gap-2 border-b border-slate-100 pb-3"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-800">
                  {plan.name}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  ฿{formatCurrency(getPlanPremium(plan))} / ปี
                </p>
              </div>
              <button
                aria-label={`นำ ${plan.name} ออกจากตะกร้า`}
                onClick={() => onRemove(plan.id)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
              >
                <Trash2 size={15} />
              </button>
            </div>
          ))}
        </div>
      )}
      <div className="mt-4 border-t border-slate-100 pt-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-500">เบี้ยประกันรวมต่อปี</span>
          <span className="text-xl font-extrabold text-slate-900">
            ฿{formatCurrency(total)}
          </span>
        </div>
        <button
          onClick={onContinue}
          disabled={!plans.length}
          className="mt-4 w-full rounded-xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
        >
          ดำเนินการต่อ ({plans.length})
        </button>
        <p className="mt-2 text-center text-[11px] text-slate-400">
          ยอดเบี้ยประกันเป็นราคาเบื้องต้น
        </p>
      </div>
    </aside>
  );
}
