# Local LLM dev (Ollama)

**Status:** planned for WK03 (PH01).

PH01 wires Ollama as a local fallback provider for development to keep iteration
fast and offline-capable. Until then, all model calls go through OpenRouter
(VND08) or direct vendor APIs.

## Planned setup (WK03)

1. `brew install ollama` (macOS) or platform equivalent.
2. `ollama pull llama3.2` and `ollama pull qwen2.5-coder` (defaults TBD).
3. `OLLAMA_BASE_URL=http://localhost:11434` exported via Doppler dev profile.
4. `apps/workers` wires Ollama into the model-router fallback chain.

## Why local

- KS01 (model_provider) drill cadence: monthly tabletop.
- Eliminates a class of dev-time vendor outages.
- Required for offline demo mode.
