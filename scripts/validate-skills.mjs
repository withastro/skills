#!/usr/bin/env node
// Validates every skill in skills/ against the Agent Skills specification
// with the reference validator (skills-ref).
//
// The specification allows a fixed set of frontmatter fields. A few harnesses
// read extra ones; those listed in HARNESS_FIELDS are removed from a temporary
// copy before validating, so a skill can use them and still be checked for
// everything else. Any other unknown field fails validation as usual.

import { spawnSync } from 'node:child_process';
import { cpSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { root } from './lib/env.mjs';

const SKILLS_REF = 'skills-ref==0.1.1';

// Frontmatter fields outside the specification that skills here may use.
// disable-model-invocation: Claude Code runs the skill only as a typed command.
const HARNESS_FIELDS = ['disable-model-invocation'];

const skillsDir = join(root, 'skills');
const skills = readdirSync(skillsDir).filter((name) => statSync(join(skillsDir, name)).isDirectory());
const workDir = mkdtempSync(join(tmpdir(), 'validate-skills-'));
let failed = false;

try {
  for (const skill of skills) {
    // The validator requires the directory name to match the skill name.
    const copy = join(workDir, skill);
    cpSync(join(skillsDir, skill), copy, { recursive: true });
    const file = join(copy, 'SKILL.md');
    const text = readFileSync(file, 'utf8');
    const end = text.indexOf('\n---', 3);
    const frontmatter = text
      .slice(0, end)
      .split('\n')
      .filter((line) => !HARNESS_FIELDS.some((field) => line.startsWith(`${field}:`)))
      .join('\n');
    writeFileSync(file, frontmatter + text.slice(end));

    const result = spawnSync('uvx', ['--python', '3.13', '--from', SKILLS_REF, 'agentskills', 'validate', copy], { encoding: 'utf8' });
    if (result.error) {
      console.error(`Could not run uvx: ${result.error.message}`);
      process.exit(1);
    }
    const output = (result.stdout + result.stderr).replaceAll(copy, `skills/${skill}`).trim();
    console.log(output);
    if (result.status !== 0) failed = true;
  }
} finally {
  rmSync(workDir, { recursive: true, force: true });
}

process.exit(failed ? 1 : 0);
