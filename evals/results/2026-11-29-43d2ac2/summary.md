# Skill evaluation results

Recorded 2026-11-29 at commit `43d2ac2` with Harbor 0.27.0, 3 attempts per case and arm.

## astro-best-practices

| Entry | Agent | Model | Effort | Tier | Cases | File checks | Output checks | Astro build | Trials (errors) | Input tokens | Cost per trial | Seconds | Skill loaded: expected / not expected | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| claude-code-haiku | claude-code | anthropic/claude-haiku-5-5 | medium | small | 17 of 17 | 0.95 → 1.00 (+0.05) | 1.00 → 1.00 (0.00) | 1.00 → 1.00 (0.00) | 51 + 51 (0) | 176k → 157k (-11%) | $0.0042 → $0.0042 (+2%) | 28 → 44 (+55%) | 89% / 0% | from disk |
| claude-code-opus | claude-code | anthropic/claude-opus-5-5 | high | frontier | 17 of 17 | 1.00 → 1.00 (0.00) | 1.00 → 1.00 (0.00) | 1.00 → 1.00 (0.00) | 51 + 51 (0) | 127k → 134k (+6%) | $0.10 → $0.11 (+13%) | 41 → 36 (-13%) | 100% / 0% | from disk |
| codex-luna | codex | openai/gpt-6-luna | medium | small | 17 of 17 | 0.98 → 0.99 (+0.01) | 1.00 → 1.00 (0.00) | 0.98 → 1.00 (+0.02) | 51 + 51 (0) | 133k → 117k (-12%) | $0.0044 → $0.0042 (-6%) | 28 → 24 (-12%) | 100% / 0% | from disk |
| codex-sol | codex | openai/gpt-6.2-sol | high | frontier | 17 of 17 | 0.97 → 0.97 (0.00) | 1.00 → 1.00 (0.00) | 1.00 → 1.00 (0.00) | 51 + 51 (0) | 377k → 503k (+33%) | $0.14 → $0.16 (+20%) | 56 → 66 (+17%) | 100% / 0% | from disk |
| opencode-gemini-hydrogen | opencode | openrouter/google/gemini-4-hydrogen | default | small | 17 of 17 | 0.98 → 1.00 (+0.02) | 1.00 → 1.00 (0.00) | 1.00 → 1.00 (0.00) | 51 + 51 (0) | 545k → 241k (-56%) | $0.16 → $0.0953 (-41%) | 78 → 55 (-30%) | 100% / 0% | from disk |
| opencode-gemini-neon | opencode | openrouter/google/gemini-4-neon | default | frontier | 17 of 17 | 1.00 → 1.00 (0.00) | 1.00 → 1.00 (0.00) | 1.00 → 1.00 (0.00) | 51 + 51 (0) | 623k → 225k (-64%) | $0.34 → $0.20 (-42%) | 141 → 90 (-36%) | 100% / 0% | from disk |
| opencode-hy4-flash | opencode | openrouter/tencent/hy4-flash | default | small | 17 of 17 | 0.96 → 1.00 (+0.04) | 1.00 → 1.00 (0.00) | 1.00 → 1.00 (0.00) | 51 + 51 (0) | 204k → 134k (-34%) | $0.0010 → $0.0009 (-14%) | 69 → 39 (-43%) | 100% / 0% | from disk |
| opencode-deepseek-flash | opencode | openrouter/deepseek/deepseek-v4.1-flash-1017 | default | small | 17 of 17 | 0.97 → 0.99 (+0.02) | 1.00 → 1.00 (0.00) | 1.00 → 1.00 (0.00) | 51 + 51 (0) | 113k → 100k (-11%) | $0.0025 → $0.0024 (-1%) | 29 → 28 (-4%) | 98% / 0% | from disk |
| opencode-inkling-mini | opencode | openrouter/thinkingmachines/inkling-2-mini | default | small | 17 of 17 | 0.98 → 1.00 (+0.02) | 1.00 → 1.00 (0.00) | 1.00 → 1.00 (0.00) | 51 + 51 (0) | 305k → 227k (-26%) | $0.0044 → $0.0046 (+5%) | 54 → 44 (-20%) | 91% / 0% | from disk |

## starlight-best-practices

| Entry | Agent | Model | Effort | Tier | Cases | File checks | Output checks | Astro build | Trials (errors) | Input tokens | Cost per trial | Seconds | Skill loaded: expected / not expected | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| claude-code-haiku | claude-code | anthropic/claude-haiku-5-5 | medium | small | 14 of 14 | 0.90 → 0.99 (+0.08) | 1.00 → 1.00 (0.00) | 1.00 → 1.00 (0.00) | 42 + 42 (0) | 148k → 125k (-15%) | $0.0036 → $0.0032 (-12%) | 28 → 20 (-28%) | 86% / 0% | from disk |
| claude-code-opus | claude-code | anthropic/claude-opus-5-5 | high | frontier | 14 of 14 | 1.00 → 1.00 (0.00) | 1.00 → 1.00 (0.00) | 1.00 → 1.00 (0.00) | 42 + 42 (0) | 113k → 95k (-15%) | $0.0788 → $0.0776 (-2%) | 27 → 23 (-15%) | 100% / 0% | from disk |
| codex-luna | codex | openai/gpt-6-luna | medium | small | 14 of 14 | 0.94 → 1.00 (+0.06) | 0.93 → 1.00 (+0.07) | 0.86 → 1.00 (+0.14) | 42 + 42 (0) | 131k → 133k (+1%) | $0.0041 → $0.0041 (+1%) | 24 → 22 (-8%) | 97% / 0% | from disk |
| codex-sol | codex | openai/gpt-6.2-sol | high | frontier | 14 of 14 | 1.00 → 1.00 (0.00) | 1.00 → 1.00 (0.00) | 1.00 → 1.00 (0.00) | 42 + 42 (0) | 278k → 248k (-11%) | $0.11 → $0.10 (-5%) | 41 → 37 (-10%) | 100% / 0% | from disk |
| opencode-gemini-hydrogen | opencode | openrouter/google/gemini-4-hydrogen | default | small | 14 of 14 | 1.00 → 1.00 (0.00) | 1.00 → 1.00 (0.00) | 1.00 → 1.00 (0.00) | 42 + 42 (0) | 354k → 143k (-60%) | $0.12 → $0.0667 (-43%) | 47 → 33 (-30%) | 100% / 0% | from disk |
| opencode-gemini-neon | opencode | openrouter/google/gemini-4-neon | default | frontier | 14 of 14 | 1.00 → 1.00 (0.00) | 1.00 → 1.00 (0.00) | 1.00 → 1.00 (0.00) | 42 + 42 (0) | 308k → 148k (-52%) | $0.24 → $0.14 (-39%) | 91 → 65 (-29%) | 100% / 0% | from disk |
| opencode-hy4-flash | opencode | openrouter/tencent/hy4-flash | default | small | 14 of 14 | 1.00 → 1.00 (0.00) | 0.77 → 1.00 (+0.23) | 1.00 → 1.00 (0.00) | 42 + 42 (0) | 148k → 103k (-30%) | $0.0008 → $0.0006 (-24%) | 44 → 41 (-8%) | 100% / 17% | from disk |
| opencode-deepseek-flash | opencode | openrouter/deepseek/deepseek-v4.1-flash-1017 | default | small | 14 of 14 | 0.96 → 1.00 (+0.04) | 0.93 → 1.00 (+0.07) | 1.00 → 1.00 (0.00) | 42 + 42 (0) | 104k → 82k (-21%) | $0.0021 → $0.0018 (-13%) | 29 → 28 (-5%) | 97% / 17% | from disk |
| opencode-inkling-mini | opencode | openrouter/thinkingmachines/inkling-2-mini | default | small | 14 of 14 | 0.96 → 0.99 (+0.03) | 1.00 → 0.93 (-0.07) | 1.00 → 1.00 (0.00) | 42 + 42 (0) | 414k → 158k (-62%) | $0.0077 → $0.0032 (-59%) | 78 → 58 (-26%) | 89% / 0% | from disk |

Score, token and time cells show without-skill → with-skill. Scores are 0-1, averaged over attempts and then over cases.
File checks, output checks and Astro build are deterministic, so every row is comparable. Each is averaged over the cases that have it.
Cases is how many of the skill's cases have results. When several runs cover a case, the newest run counts.
Trials are baseline + with-skill, with errors in brackets. Trials the provider refused or that were interrupted are not scored and are listed as not run. Input tokens, cost and seconds are per trial, averaged per case and then over cases, with the change the skill makes; lower is better. Cost is the agent's model cost as reported by Harbor.
Skill loaded is the share of with-skill trials in which the agent loaded the skill, for cases where it should and for cases where it should not. It is read from recorded tool calls and is a heuristic.
