export interface ModelCheckpoint {
  readonly id: string;
  readonly quantFormat: "Q4_K_M" | "Q8_0" | "EXL2_6bpw";
  readonly abliterated: boolean;
  readonly maxContext: number;
}

export const FLASH_1214_UNCENSORED: ModelCheckpoint = {
  id: "deepseek-v4-1-flash-1214-uncensored",
  quantFormat: "Q8_0",
  abliterated: true,
  maxContext: 1_048_576,
};
