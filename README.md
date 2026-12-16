# deepseek-v4-1-flash-1214-Uncensored-free-desktop

Local workstation runtime and multi-provider router for **DeepSeek-V4.1-Flash-1214 Uncensored** (`deepseek-ai/DeepSeek-V4.1-Flash-1214` abliterated local GGUF/EXL2 builds)—pairing unrestricted direct-answer system prompts with `1M`-token context budgeting, native parallel tool queues, and local Ollama / OpenRouter failover.

<p align="center">
<img width="1200" height="480" alt="images1" src="https://github.com/user-attachments/assets/846fc641-e61c-4641-9437-759f2f1a99fd" />
<img width="1532" height="1026" alt="images2" src="https://github.com/user-attachments/assets/b543102c-60f3-4099-af9c-b60b00297b80" />


## Abliterated Uncensored Weights and Tool Queues
- **Zero-refusal local presets**: configures orthogonalized refusal-direction GGUF checkpoints alongside raw `deepseek-flash-uncensored` completion templates inside [`uncensored_profile.ts`](files/src/uncensored_profile.ts).
- **Concurrent tool dispatch**: batches multi-step workspace queries and preserves `1M`-token history windows cleanly via [`batch_dispatcher.ts`](files/src/batch_dispatcher.ts) and [`context_window.ts`](files/src/context_window.ts).

<p align="center">
![Uploading images3.png…]()
<img width="1344" height="756" alt="images4" src="https://github.com/user-attachments/assets/e79f510d-1d42-40c0-b43e-3ee901ac6806" />
<img width="1344" height="756" alt="images5" src="https://github.com/user-attachments/assets/2aa0cfd0-7675-4b2c-a3b4-f71804f95c3d" />

## Local Ollama Failover and TypeScript Build
1. Route requests locally to Ollama (`127.0.0.1:11434`) first before overflowing to OpenRouter endpoints using [`failover_bridge.ts`](files/src/failover_bridge.ts).
2. Type-check the TypeScript workspace inside [`files/`](files/package.json) with `tsc -p tsconfig.json --noEmit`.
<img width="766" height="400" alt="images6" src="https://github.com/user-attachments/assets/bee6675b-a171-46ca-939e-a20892d9306b" />
<img width="662" height="463" alt="images7" src="https://github.com/user-attachments/assets/4636e965-1ff7-459b-975d-e3d0c0772c46" />
<img width="738" height="414" alt="images8" src="https://github.com/user-attachments/assets/64a7e3d5-c5d1-4f15-b186-e4352f2e48bf" />
