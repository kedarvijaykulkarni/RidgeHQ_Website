export type MarketingPhase = 'pilot' | 'public';
export type PricingMode = 'pilot' | 'public';

export interface MarketingConfig {
  phase: MarketingPhase;
  pricingMode: PricingMode;
  allowSelfServiceSignup: boolean;
  commissionRateDirectBookings: string;
}

export const marketingConfig: MarketingConfig = {
  phase: 'pilot',
  // Owner approval 2026-12-19 (D2): the €49/€89/€149 plans in plans.ts are public.
  pricingMode: 'public',
  allowSelfServiceSignup: false,
  commissionRateDirectBookings: '0%',
};
