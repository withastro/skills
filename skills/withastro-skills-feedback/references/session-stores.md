# Session stores

Where coding agents keep their sessions, and how to select the sessions for one project directory. Layouts were checked in November 2026 and change between agent releases: if a store is missing or looks different, inspect its structure (file names, the keys of the first record, the table list) before giving up on it, and skip it if it cannot be read.

`<dir>` below is the absolute path of the project root. Repeat each lookup for the project's git worktrees (`git worktree list`).

## Contents

- [Stores](#stores)
- [Reading a session without reading all of it](#reading-a-session-without-reading-all-of-it)
- [Other agents](#other-agents)

## Stores

### Claude Code

- Location: `~/.claude/projects/<encoded dir>/*.jsonl`, one file per session. The directory name is `<dir>` with `/` and `.` replaced by `-`.
- Each line is a JSON record with `type` (`user`, `assistant`, and bookkeeping types to ignore) and `cwd`.
- Model: `message.model` on `assistant` records. Effort: `effort` on the same records.
- Tool calls are `tool_use` blocks in `message.content` of `assistant` records; results are `tool_result` blocks in the following `user` record.
- A skill was loaded if there is a `Skill` tool call naming it, or a read of its `SKILL.md`.

### Codex

- Location: `~/.codex/sessions/<year>/<month>/<day>/rollout-*.jsonl`, one file per session, for every project together.
- The first line has `type: "session_meta"`; its `payload.cwd` is the working directory and `payload.cli_version` the version. Select files with `grep -l '"cwd":"<dir>"'` on the first line only (`head -n 1`).
- Model and effort: `payload.model` and `payload.effort` on `turn_context` records.
- Commands and edits are `response_item` records whose `payload.type` ends in `tool_call`, each followed by a matching `..._output` record.

### OpenCode

- Location: a SQLite database. `opencode debug paths` prints its path on the `db` line; the default is `~/.local/share/opencode/opencode.db` (`$XDG_DATA_HOME/opencode/` if that is set). Open it read-only: `sqlite3 -readonly`.
- The schema has changed between releases, and old tables stay in the file after a migration. Run `.tables` first and use the newest pair that has rows:
  - Current (checked with OpenCode 2.3): sessions in `session_v2`, content in `session_message`.
  - Older: sessions in `session`, content in `message` and `part`.
- Sessions: `SELECT id, model, version FROM session_v2 WHERE directory = '<dir>'`. `model` is JSON with `id` and `providerID`. Check the older `session` table the same way; sessions from before the migration may exist only there.
- Content, current schema: `SELECT type, data FROM session_message WHERE session_id = ? ORDER BY seq`. `type` is `user`, `assistant` or a bookkeeping type to ignore. For `user`, `data` is JSON with `text`. For `assistant`, `data` has `model` (`id`, `providerID`, `variant`) and a `content` array whose items have `type` `text`, `reasoning` or `tool`; a `tool` item has `name` and `state` (`input`, `content`, and `status`, which is `error` for a failed call).
- Content, older schema: the `part` table, selected by `session_id`; `data` is JSON, and tool calls have `"type":"tool"` with the name in `tool` and the result in `state`.

### GitHub Copilot CLI

- Location: `~/.copilot/session-state/<session id>/events.jsonl`.
- The `session.start` event has `data.context.cwd` and `data.context.gitRoot`, and `data.copilotVersion`. Select sessions whose `cwd` or `gitRoot` is `<dir>`.
- Model: `session.model_change` events.

### Pi

- Location: `~/.pi/agent/sessions/<encoded dir>/*.jsonl`. The directory name is `<dir>` with `/` replaced by `-`, wrapped in `--`.
- The first record has `type: "session"` and `cwd`. `message` records have `message.role` (`user`, `assistant`, `toolResult`); `assistant` messages carry `model`. `model_change` and `thinking_level_change` records give the model and effort.

## Reading a session without reading all of it

Session files are large and mostly irrelevant. Narrow them down first:

1. Keep only sessions that mention Astro at all: search for `astro` in tool calls (`astro build`, `astro check`, `astro.config`, `.astro"`).
2. In those, search tool results for failure text: `[ERROR]`, `AstroError`, `AstroUserError`, `Error:`, `Cannot find module`, `is not exported`, `Invalid`, `deprecated`, `exit code 1`.
3. For each hit, read only the records around it: the edit before the failure and the edit after the next successful build.
4. Search user messages for corrections: `removed`, `deprecated`, `old`, `wrong`, `doesn't exist`, `still`, `again`.
5. Count repeated edits to the same Astro file within one session.

Use `jq`, `grep` or a short script that prints record types and matched lines, not whole records: one record can hold an entire file or a base64 image.

## Other agents

For an agent not listed here (Gemini CLI, Cursor, Amp, Droid and others), check its documentation or its directory under `~`, `~/.config` or `~/.local/share` for a sessions, chats or history store, and apply the same approach: select by working directory, find the model, search for failures. If its sessions cannot be tied to a directory, leave that agent out and say so in the report to the user.
