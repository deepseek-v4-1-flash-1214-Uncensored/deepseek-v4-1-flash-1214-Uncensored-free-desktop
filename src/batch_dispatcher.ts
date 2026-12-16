export interface UncensoredToolCall {
  readonly callId: string;
  readonly toolName: string;
  readonly payloadJson: string;
}

export function groupToolBatches(
  calls: readonly UncensoredToolCall[],
  maxConcurrency = 8,
): UncensoredToolCall[][] {
  const waves: UncensoredToolCall[][] = [];
  for (let i = 0; i < calls.length; i += maxConcurrency) {
    waves.push(calls.slice(i, i + maxConcurrency));
  }
  return waves;
}
