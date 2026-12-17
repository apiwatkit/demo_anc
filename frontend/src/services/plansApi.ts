import type { Plan } from "../types/plan";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000";

const PLANS_ENDPOINT = import.meta.env.VITE_PLANS_ENDPOINT ?? "/plans";

export interface PlanFilters {
  category?: string;
  insurer?: string;
  coverage: string[];
  age?: string;
  page: number;
  limit: number;
}

export interface PlanPage {
  items: Plan[];
  total: number;
  totalPages: number;
  page: number;
}

interface PlansApiResponse {
  data: Plan[];
  pagination: {
    total: number;
    per_page: number;
    current_page: number;
    last_page: number;
  };
}

export async function getPlans(
  filters: PlanFilters,
  signal?: AbortSignal,
): Promise<PlanPage> {
  const params = new URLSearchParams();

  if (filters.category) {
    params.set("category", filters.category);
  }

  if (filters.insurer) {
    params.set("insurer", filters.insurer);
  }

  if (filters.age) {
    params.set("age", filters.age);
  }

  filters.coverage.forEach((value) => {
    params.append("coverage", value);
  });

  params.set("page", String(filters.page));

  // Backend รองรับเฉพาะ 10, 20, 50
  const allowedPerPage = [10, 20, 50];
  const perPage = allowedPerPage.includes(filters.limit) ? filters.limit : 10;

  params.set("per_page", String(perPage));

  const response = await fetch(
    `${API_BASE_URL}${PLANS_ENDPOINT}?${params.toString()}`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      signal,
    },
  );

  if (!response.ok) {
    const message = await response.text();

    throw new Error(
      message || `ไม่สามารถโหลดรายการแผนประกันได้ (${response.status})`,
    );
  }

  const payload: PlansApiResponse = await response.json();

  return {
    items: payload.data ?? [],
    total: payload.pagination.total,
    totalPages: payload.pagination.last_page,
    page: payload.pagination.current_page,
  };
}
