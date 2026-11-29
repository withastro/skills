# Astro Skills

Official [Agent Skills](https://agentskills.io/) for building with [Astro](https://astro.build/). They give coding agents the current Astro and Starlight APIs, so the agent does not fall back on patterns from older releases.

| Skill | Use it for |
| --- | --- |
| [`astro-best-practices`](skills/astro-best-practices/SKILL.md) | Writing, reviewing and upgrading Astro 7 projects: components and islands, content collections, rendering and routing, actions, sessions, environment variables, Markdown, images |
| [`starlight-best-practices`](skills/starlight-best-practices/SKILL.md) | Starlight documentation sites: configuration, sidebar, authoring, component overrides, custom pages, theming, i18n, plugins |
| [`withastro-skills-feedback`](skills/withastro-skills-feedback/SKILL.md) | Run only as the command `/withastro-skills-feedback`. Reviews this project's past agent sessions for Astro and Starlight mistakes and, after you approve the text, files them as one anonymised issue here |

## Install

With the [`skills`](https://skills.sh/) CLI, for any supported agent:

```sh
npx skills add withastro/skills
```

As a Claude Code plugin, which also configures the [Astro docs MCP server](https://docs.astro.build/en/guides/build-with-ai/):

```
/plugin marketplace add withastro/skills
/plugin install astro@astro
```

The skills work without the MCP server. When it is available, they use it to look up APIs in the official docs.

## How the skills are built

Each skill is a short `SKILL.md` that lists the removed and renamed APIs agents most often get wrong, plus a few reference files the agent reads only when the task needs them. The skills point to the official docs instead of copying them.

Each skill directory holds only what an agent needs, plus a `skill-card.md` (owner, intended use, risks and evidence). The evaluation cases and fixture projects live in [`evals/`](evals/), outside the skills, so they are not installed into your project.

## Checks

| Check | What it covers | When |
| --- | --- | --- |
| Validate | Agent Skills specification, eval cases and fixtures | Every pull request |
| Skill checks | [NVIDIA SkillEvaluator](https://github.com/NVIDIA/SkillEvaluator) Tier 1: quality score, harness compatibility, security scanning with SkillSpector and Gitleaks | Every pull request |
| Deduplication | SkillEvaluator Tier 2: repeated instructions inside a skill and overlap between skills | Locally, by maintainers with their own provider keys |
| Evals | [Harbor](https://github.com/harbor-framework/harbor): each case run with and without the skill on Claude Code, Codex and OpenCode, with a small and a frontier model each and a set reasoning effort | Locally, by maintainers with their own provider keys |

The repository is set up for [mise](https://mise.jdx.dev/): `mise install` provides the tools and `mise run check` runs every check that needs no model key.

See [CONTRIBUTING.md](CONTRIBUTING.md) for how to run them and how to change a skill, and [docs/release-checklist.md](docs/release-checklist.md) for the release steps.

## Measured results

Each skill is evaluated by running the same tasks with and without it and comparing deterministic scores. Results are recorded by maintainers from full local runs; see [CONTRIBUTING.md](CONTRIBUTING.md#recording-results).

<!-- results:start -->
Recorded 2026-11-29 at commit `43d2ac2` with Harbor 0.27.0, 3 attempts per case and arm. Score cells show the score without the skill → with it (0-1). Cost and time show the change the skill makes per trial; negative is cheaper or faster.

| Skill | Agent | Model | Effort | File checks | Output checks | Build | Cost per trial | Time per trial | Skill loaded when expected |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| astro-best-practices | claude-code | `anthropic/claude-haiku-5-5` | medium | 0.95 → 1.00 | 1.00 → 1.00 | 1.00 → 1.00 | +2% | +55% | 89% |
| astro-best-practices | claude-code | `anthropic/claude-opus-5-5` | high | 1.00 → 1.00 | 1.00 → 1.00 | 1.00 → 1.00 | +13% | -13% | 100% |
| astro-best-practices | codex | `openai/gpt-6-luna` | medium | 0.98 → 0.99 | 1.00 → 1.00 | 0.98 → 1.00 | -6% | -12% | 100% |
| astro-best-practices | codex | `openai/gpt-6.2-sol` | high | 0.97 → 0.97 | 1.00 → 1.00 | 1.00 → 1.00 | +20% | +17% | 100% |
| astro-best-practices | opencode | `openrouter/google/gemini-4-hydrogen` | default | 0.98 → 1.00 | 1.00 → 1.00 | 1.00 → 1.00 | -41% | -30% | 100% |
| astro-best-practices | opencode | `openrouter/google/gemini-4-neon` | default | 1.00 → 1.00 | 1.00 → 1.00 | 1.00 → 1.00 | -42% | -36% | 100% |
| astro-best-practices | opencode | `openrouter/tencent/hy4-flash` | default | 0.96 → 1.00 | 1.00 → 1.00 | 1.00 → 1.00 | -14% | -43% | 100% |
| astro-best-practices | opencode | `openrouter/deepseek/deepseek-v4.1-flash-1017` | default | 0.97 → 0.99 | 1.00 → 1.00 | 1.00 → 1.00 | -1% | -4% | 98% |
| astro-best-practices | opencode | `openrouter/thinkingmachines/inkling-2-mini` | default | 0.98 → 1.00 | 1.00 → 1.00 | 1.00 → 1.00 | +5% | -20% | 91% |
| starlight-best-practices | claude-code | `anthropic/claude-haiku-5-5` | medium | 0.90 → 0.99 | 1.00 → 1.00 | 1.00 → 1.00 | -12% | -28% | 86% |
| starlight-best-practices | claude-code | `anthropic/claude-opus-5-5` | high | 1.00 → 1.00 | 1.00 → 1.00 | 1.00 → 1.00 | -2% | -15% | 100% |
| starlight-best-practices | codex | `openai/gpt-6-luna` | medium | 0.94 → 1.00 | 0.93 → 1.00 | 0.86 → 1.00 | +1% | -8% | 97% |
| starlight-best-practices | codex | `openai/gpt-6.2-sol` | high | 1.00 → 1.00 | 1.00 → 1.00 | 1.00 → 1.00 | -5% | -10% | 100% |
| starlight-best-practices | opencode | `openrouter/google/gemini-4-hydrogen` | default | 1.00 → 1.00 | 1.00 → 1.00 | 1.00 → 1.00 | -43% | -30% | 100% |
| starlight-best-practices | opencode | `openrouter/google/gemini-4-neon` | default | 1.00 → 1.00 | 1.00 → 1.00 | 1.00 → 1.00 | -39% | -29% | 100% |
| starlight-best-practices | opencode | `openrouter/tencent/hy4-flash` | default | 1.00 → 1.00 | 0.77 → 1.00 | 1.00 → 1.00 | -24% | -8% | 100% |
| starlight-best-practices | opencode | `openrouter/deepseek/deepseek-v4.1-flash-1017` | default | 0.96 → 1.00 | 0.93 → 1.00 | 1.00 → 1.00 | -13% | -5% | 97% |
| starlight-best-practices | opencode | `openrouter/thinkingmachines/inkling-2-mini` | default | 0.96 → 0.99 | 1.00 → 0.93 | 1.00 → 1.00 | -59% | -26% | 89% |

Full record: [`evals/results/2026-11-29-43d2ac2/`](evals/results/2026-11-29-43d2ac2/summary.md). How these are measured: [CONTRIBUTING.md](CONTRIBUTING.md#evaluations).
<!-- results:end -->

## License

[MIT](LICENSE)
