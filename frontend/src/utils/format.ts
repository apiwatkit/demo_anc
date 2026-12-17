import type { Plan } from "../types/plan";

export function formatCurrency(value: number | string | undefined): string {
  const amount = Number(value ?? 0);
  if (!Number.isFinite(amount)) return "—";
  return new Intl.NumberFormat("th-TH", { maximumFractionDigits: 0 }).format(
    amount,
  );
}

export function getRelationName(
  value: { name?: string } | string | undefined,
): string {
  if (!value) return "ไม่ระบุ";
  return typeof value === "string" ? value : (value.name ?? "ไม่ระบุ");
}

export function getPlanPremium(plan: Plan): number {
  const premiums = plan.premiums ?? [];

  if (premiums.length === 0) {
    return 0;
  }

  // กรณียังไม่ได้ระบุอายุ ให้แสดงเบี้ยประกันเริ่มต้น
  const lowestPremium = Math.min(
    ...premiums.map((item) => Number(item.premium)),
  );

  return lowestPremium;
}
