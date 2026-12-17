export interface Coverage {
  id: number;
  name: string;
  description: string;
  sum_insured: string;
}

export interface Premium {
  min_age: number;
  max_age: number;
  premium: string;
  effective_from: string;
  effective_to: string | null;
}

export interface Plan {
  id: number;
  plan_code: string;
  name: string;
  description: string;
  insurer: {
    id: number;
    name: string;
  };
  category: {
    id: number;
    name: string;
  };
  premiums: Premium[];
  coverages: Coverage[];
}
