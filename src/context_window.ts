export interface UncensoredContextBudget {
  readonly maxTokens: number;
  readonly reservedSystem: number;
  readonly reservedOutput: number;
}

export function usableHistoryBudget(budget: UncensoredContextBudget): number {
  return Math.max(0, budget.maxTokens - budget.reservedSystem - budget.reservedOutput);
}

export const DEFAULT_UNCENSORED_BUDGET: UncensoredContextBudget = {
  maxTokens: 1_048_576,
  reservedSystem: 8_192,
  reservedOutput: 32_768,
};
