export type RunnerTarget = "ollama-local" | "llama-cpp-server" | "openrouter";

export interface EndpointStatus {
  readonly target: RunnerTarget;
  readonly latencyMs: number;
  readonly healthy: boolean;
}

export function selectOptimalRunner(probes: readonly EndpointStatus[]): RunnerTarget {
  const healthy = probes.filter((p) => p.healthy).sort((a, b) => a.latencyMs - b.latencyMs);
  return healthy[0]?.target ?? "ollama-local";
}
