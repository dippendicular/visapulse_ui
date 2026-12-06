/**
 * Contracts for data returned by the cms API. ui never imports cms code — keep these in sync
 * with cms/src/common/schemas.ts (later: generate from the API's OpenAPI spec).
 */
export interface Sourced {
  source: { label: string; url: string };
  lastVerified: string; // YYYY-MM-DD
}

export interface CalcResult {
  calculatorId: string;
  ruleVersion: string;
  total: number;
  max?: number;
  breakdown: { factor: string; label: string; points: number; max: number }[];
  eligible?: boolean;
  reasons?: string[];
  improvements: { action: string; deltaPoints: number; effort: 'low' | 'med' | 'high' }[];
  comparisons?: { label: string; value: number; source: string; asOf: string }[];
}

/* ---------- Data endpoints (served by cms; every block sourced + dated) ---------- */

export interface Draw { date: string; program: string; itas: number; cutoff: number }
export interface DrawsResponse extends Sourced { draws: Draw[]; cutoffHistory: { date: string; cutoff: number }[] }

export interface ProcessingTime { visaType: string; time: string; trend: 'up' | 'down' | 'flat' }
export interface ProcessingTimesResponse extends Sourced { countries: { country: string; items: ProcessingTime[] }[] }

export interface FeePackage { id: string; name: string; summary: string; startingPrice: number; inclusions: string[]; href: string }
export interface FeesResponse { currency: string; packages: FeePackage[]; consultations: { id: string; name: string; durationMin: number; price: number; includes: string[] }[]; refundPolicyUrl?: string }

export interface GovFee extends Sourced { program: string; label: string; amount: number; currency: string }

export interface CompareRow extends Sourced { label: string; values: Record<string, string> }
export interface CompareResponse { countries: string[]; rows: CompareRow[] }

export interface CostOfLivingCity extends Sourced {
  city: string;
  fxRate: number; // display-currency units per one local-currency unit
  currency: string;
  profiles: Record<'student' | 'single' | 'family', { rent: number; food: number; transport: number; utilities: number }>;
}
/** `cities[]` are compared with each other; the visitor picks their "from" and "to" city. */
export interface CostOfLivingResponse { displayCurrency: string; cities: CostOfLivingCity[] }

export interface University extends Sourced { slug: string; name: string; city: string; country: string; tuitionLocal: string; nextIntake: string; pgwpEligible: boolean }
export interface Occupation extends Sourced { code: string; title: string; country: string; medianSalary: string; shortage: boolean }

export interface Announcement { id: string; text: string; href: string }

export interface ServiceDetail {
  slug: string;
  eligibility: string[];
  steps: { title: string; duration: string; body: string }[];
  documents: string[];
  refusalReasons: { reason: string; prevention: string }[];
  processingTime?: Sourced & { value: string };
  governmentFees?: GovFee[];
  faqs: { q: string; a: string }[];
}

export interface Article { slug: string; title: string; excerpt: string; publishedAt: string; kind: 'guide' | 'news' }

export interface TeamMember { name: string; role: string; credentials: string; languages: string[]; photoUrl?: string; registerUrl?: string; bio: string }
