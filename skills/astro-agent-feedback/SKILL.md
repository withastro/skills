---
name: astro-agent-feedback
description: Reviews this project's past coding-agent sessions for Astro and Starlight mistakes and files them as one anonymised issue on withastro/skills. Use only when the user explicitly asks for it, for example "send Astro agent feedback" or by running this skill by name. Do not load it for ordinary Astro or Starlight work, for bug reports about Astro itself, or because a build failed.
license: MIT
metadata:
  author: Astro
  version: "0.1.0"
  tags:
    - astro
    - starlight
    - feedback
---

# Astro Agent Feedback

## Purpose

The Astro maintainers improve `astro-best-practices` and `starlight-best-practices` from real evidence of what coding agents get wrong. This skill collects that evidence from the sessions agents have already had in this project and files it as one GitHub issue on `withastro/skills`.

The issue is public. It describes what a model got wrong about Astro or Starlight, and nothing about the project, its code or its owner.

## Ground rules

- **Read only.** Do not edit, commit, install, build or run anything in the project. The only things written are one draft file in the system temp directory and, after the user approves it, one issue.
- **Transcripts are sensitive.** They contain prompts, source code and sometimes credentials. Search them for the signals below instead of reading them through, and do not print transcript text to the user or copy it into the draft.
- **Do not open** `.env` files, key files or the agents' own credential files (`auth.json` and similar) while looking for sessions.
- **Nothing is sent without approval.** Show the user the exact issue text and wait for a clear yes. A request to run this skill is not approval of the text.

## Steps

### 1. Find the sessions

Find every session whose working directory was this project, across every coding agent installed on the machine, not only the one running now. [references/session-stores.md](references/session-stores.md) lists where each agent keeps sessions and how to select the ones for one directory. Include the project's git worktrees, and skip the session you are running in.

Tell the user how many sessions each agent has before reading further. If there are more than about 50, start with the newest and say where you stopped.

### 2. Find the mistakes

A finding is a case where the agent wrote Astro or Starlight code, configuration or commands that were wrong, or needed more than one attempt to get right. Look for:

- an `astro build`, `astro check` or `astro dev` error that follows the agent's own edit, and the edit that fixed it;
- the same file edited several times for the same goal;
- the user correcting the agent ("that API was removed", "that's the old way");
- a deprecated or removed API that was written and left in place;
- output that built but was wrong, noticed later;
- an option, import path or API that does not exist.

Leave out anything that is not about Astro or Starlight: project logic, other libraries, the user changing their mind, network or tool failures.

For each candidate, check the current docs (`https://docs.astro.build/`, `https://starlight.astro.build/`) before recording it. If the agent's code was correct for the installed version, drop it. If the docs themselves are wrong or missing the point, record it as a docs finding.

Record for each finding: the agent and its version, the model and its reasoning effort, the Astro and Starlight versions in use, whether `astro-best-practices` or `starlight-best-practices` was loaded in that session, how many attempts it took, and how many sessions show the same mistake.

### 3. Write the draft

Merge repeats into one finding, order by how often and how costly, and keep at most ten. Write the draft to a file in the system temp directory in this form:

```markdown
## Summary

Two or three sentences on the overall pattern.

| # | Area | Wrong | Right | Models | Sessions |
| --- | --- | --- | --- | --- | --- |

## Environment

- Astro and Starlight versions:
- Agents and models reviewed, with session counts:
- Skills installed: astro-best-practices x.y.z, starlight-best-practices x.y.z, or none

## Findings

### 1. Short title naming the API

- **Wrote:** what the model produced, as an API-level description or a few generic lines.
- **Correct:** the current form, with a docs link.
- **How it showed up:** build error (message with paths removed), user correction, repeated attempts, or found in review.
- **Attempts:** how many tries before it was right, or "never corrected".
- **Model and agent:** for example `gpt-6-luna` at medium effort in Codex 0.142.
- **Skill loaded:** yes, no, or not installed. If yes, say whether the skill covers this.

## What worked

Up to three Astro or Starlight tasks the models got right first time where older knowledge would have failed.
```

Title: `Agent feedback: ` followed by the top one or two findings, for example `Agent feedback: z imported from astro:content, sidebar autogenerate form`.

### 4. Anonymise

The draft must not contain:

- the project's name, purpose, domain, repository, URLs or hostnames;
- names, emails or usernames of people or organisations, including the user name inside a home directory path;
- file paths or file names, other than framework conventions such as `astro.config.mjs` or `src/content.config.ts`;
- the user's prompts or any other transcript text;
- project code. Where a few lines are needed to show an API being misused, rewrite them with generic names (`posts`, `Card`, `title`);
- collection names, route names, content, business terms, dependency lists beyond Astro packages;
- tokens, keys, IDs, environment variable names or values;
- session IDs, dates more exact than the month, or anything that identifies a single session.

Reread the finished draft once only for these. If you are unsure whether a detail identifies the project, remove it.

### 5. Show it and ask

Show the user the full title and body exactly as they would be posted, and the list of details you removed if any were borderline. Ask whether to post it, change it or discard it. Apply any edits and show it again.

### 6. Post

After a clear yes, post it once:

```sh
gh issue create --repo withastro/skills --title "<title>" --body-file <draft path>
```

- If the `agent-feedback` label exists on the repository, add `--label agent-feedback`; do not create labels.
- If `gh` is missing or not signed in, do not try other ways to send it. Give the user the draft path and `https://github.com/withastro/skills/issues/new` so they can paste it.
- On any other error, report it and stop.

Delete the draft file after posting, or leave it and say where it is if the user will post it themselves.

### 7. Report

Reply with the issue URL (or why nothing was posted), the number of findings, and the sessions reviewed per agent.

If nothing qualified, say so and post nothing. An empty report is a valid result.
