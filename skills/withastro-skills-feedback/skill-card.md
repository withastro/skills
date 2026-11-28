# Skill Card

## Description

withastro-skills-feedback reviews a project's past coding-agent sessions for Astro and Starlight mistakes and, after the user approves the text, files them as one anonymised issue on withastro/skills.

This skill is ready for commercial/non-commercial use.

## Owner

Astro maintainers, through the [withastro/skills](https://github.com/withastro/skills) repository. Report problems in that repository's issue tracker.

## License/Terms of Use

[MIT](https://github.com/withastro/skills/blob/main/LICENSE)

## Use Case

Developers who use coding agents in an Astro or Starlight project and want to tell the Astro maintainers what those agents got wrong. The skill runs only as a command the user types, `/withastro-skills-feedback`. In Claude Code the model cannot start it; in other agents its description tells the model not to.

## Deployment Geography for Use

Global.

### Requirements / Dependencies
Requires API Key or External Credential: Yes
Credential Type(s): The user's existing GitHub CLI (`gh`) sign-in, used once to create an issue. Without it the skill hands the draft to the user to post.

Do not include secrets in prompts/logs/output; use least-privilege credentials; rotate keys as appropriate.

The skill is instructions and one reference document. It bundles no scripts. It reads session files that coding agents store in the user's home directory and uses `sqlite3`, `jq` or `grep` if present.

## Known Risks and Mitigations

Risk: Session transcripts contain prompts, source code and sometimes credentials, and the skill's output is a public issue.

Mitigation: The skill tells the agent to search transcripts for failure signals instead of reading them through, to copy no transcript text or project code into the draft, and lists what the draft must not contain (project and personal names, paths, URLs, prompts, identifiers, secrets). The agent must show the user the exact text and receive explicit approval before posting. The user is the final check and should read the draft.

Risk: The agent reads sessions from other projects, or agent credential files stored beside the sessions.

Mitigation: The skill selects sessions by the project's working directory and tells the agent not to open credential files.

Risk: The agent posts more than once, or posts without approval.

Mitigation: The skill allows one `gh issue create` call after a clear yes, and tells the agent to stop on any error and not to look for another way to send the text.

Risk: The agent reports correct code as a mistake.

Mitigation: Each finding is checked against the current docs before it is recorded, and maintainers review every issue.

Risk: Session store layouts change between agent releases, so sessions are missed.

Mitigation: The reference tells the agent to inspect a store's structure before relying on it and to report which agents it could not read.

## References

- [Agent Skills](https://agentskills.io/)
- [GitHub CLI: `gh issue create`](https://cli.github.com/manual/gh_issue_create)
- Scan evidence: the "Skill checks" workflow runs in [withastro/skills](https://github.com/withastro/skills/actions) (NVIDIA SkillEvaluator Tier 1, including SkillSpector)

## Skill Output

Output type(s): One GitHub issue on withastro/skills, and a report to the user.

Output format: Markdown, in the structure given in the skill.

Output parameters: Not applicable.

Other properties: The issue is public. Nothing is transmitted before the user approves the text.

## Skill Version

0.1.0. Signing is not yet set up; see the repository's release checklist.

## Ethical Considerations

The skill publishes information derived from private work sessions. It is built so that the published text describes model behaviour only, and so that the user sees and approves every word. Users working under a confidentiality agreement should check that even anonymised feedback is permitted before running it.
