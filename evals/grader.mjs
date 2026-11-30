// Node.js built-ins only: the trial image installs nothing else for the grader.

import { existsSync, globSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { spawnSync } from 'node:child_process';

const CASE_JSON = process.env.EVAL_CASE_JSON ?? '/tests/case.json';
const PROJECT_DIR = process.env.EVAL_PROJECT_DIR ?? '/app';
const OUTPUT_DIR = process.env.EVAL_OUTPUT_DIR ?? '/logs/verifier';

const IGNORED_DIRS = new Set(['node_modules', 'dist', '.astro', '.git', '.vercel', '.netlify', '.wrangler']);
const INSTALL_TIMEOUT_MS = 300_000;
const BUILD_TIMEOUT_MS = 240_000;

function isFile(path) {
  try {
    return statSync(path).isFile();
  } catch {
    return false;
  }
}

// A path that exists literally wins, so file names with glob characters still match.
function matchingFiles(project, pattern) {
  const matches = existsSync(join(project, pattern)) ? [pattern] : globSync(pattern, { cwd: project });
  return matches
    .map((match) => join(project, match))
    .filter((path) => isFile(path))
    .filter((path) => !relative(project, path).split(sep).some((part) => IGNORED_DIRS.has(part)))
    .sort();
}

function readText(path) {
  try {
    return readFileSync(path, 'utf8');
  } catch {
    return '';
  }
}

function runFileCheck(project, check) {
  if ('any_of' in check) {
    const reasons = [];
    for (const alternative of check.any_of) {
      const result = runFileCheck(project, alternative);
      if (result.passed) return { passed: true, reason: 'ok' };
      reasons.push(result.reason);
    }
    return { passed: false, reason: `none of: ${reasons.join('; ')}` };
  }
  const pattern = check.path ?? '';
  const files = matchingFiles(project, pattern);

  if (check.exists === false) {
    return files.length
      ? { passed: false, reason: `${pattern} should not exist` }
      : { passed: true, reason: `${pattern} is absent` };
  }
  if (!files.length) return { passed: false, reason: `${pattern} not found` };

  const texts = files.map(readText);
  for (const expression of check.contains ?? []) {
    const regex = new RegExp(expression, 'm');
    if (!texts.some((text) => regex.test(text))) {
      return { passed: false, reason: `${pattern} does not match /${expression}/` };
    }
  }
  for (const expression of check.not_contains ?? []) {
    const regex = new RegExp(expression, 'm');
    if (texts.some((text) => regex.test(text))) {
      return { passed: false, reason: `${pattern} still matches /${expression}/` };
    }
  }
  return { passed: true, reason: 'ok' };
}

function gradeFileChecks(project, checks) {
  const results = checks.map((check, index) => ({
    id: check.id ?? `check-${index + 1}`,
    ...runFileCheck(project, check),
  }));
  const passed = results.filter((result) => result.passed).length;
  return { score: passed / checks.length, checks: results };
}

function commandEnvironment() {
  const environment = { CI: '1', ASTRO_TELEMETRY_DISABLED: '1' };
  for (const name of ['PATH', 'HOME', 'TMPDIR', 'LANG']) {
    if (process.env[name]) environment[name] = process.env[name];
  }
  return environment;
}

function runCommand(command, args, cwd, timeout) {
  const completed = spawnSync(command, args, {
    cwd,
    timeout,
    env: commandEnvironment(),
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
  });
  if (completed.error?.code === 'ENOENT') return null;
  if (completed.error?.code === 'ETIMEDOUT') return { ok: false, output: `timed out after ${timeout / 1000}s` };
  if (completed.error) return { ok: false, output: String(completed.error) };
  const output = `${completed.stdout ?? ''}${completed.stderr ?? ''}`.slice(-2000);
  return { ok: completed.status === 0, output };
}

function gradeBuild(project) {
  if (!isFile(join(project, 'package.json'))) return null;
  // The agent may have added dependencies without installing them. Installing
  // here means a correct package.json is enough; it is quick when nothing changed.
  const install = runCommand('npm', ['install', '--no-audit', '--no-fund', '--loglevel=error'], project, INSTALL_TIMEOUT_MS);
  if (install === null) return null;
  if (!install.ok) return { score: 0, reason: `npm install failed: ${install.output}` };
  const build = runCommand('npx', ['--no-install', 'astro', 'build'], project, BUILD_TIMEOUT_MS);
  if (build === null) return null;
  return build.ok
    ? { score: 1, reason: 'astro build succeeded' }
    : { score: 0, reason: `astro build failed: ${build.output}` };
}

function main() {
  const testCase = JSON.parse(readFileSync(CASE_JSON, 'utf8'));
  const scores = {};
  const details = { case: testCase.id ?? null };

  const checks = testCase.file_checks ?? [];
  if (checks.length) {
    const result = gradeFileChecks(PROJECT_DIR, checks);
    scores.file_checks = result.score;
    details.file_checks = result;
  }

  const outputChecks = testCase.output_checks ?? [];
  if (testCase.build_check || outputChecks.length) {
    const result = gradeBuild(PROJECT_DIR);
    if (result !== null) {
      scores.astro_build = result.score;
      details.astro_build = result;
      if (outputChecks.length && result.score === 1) {
        const output = gradeFileChecks(join(PROJECT_DIR, 'dist'), outputChecks);
        scores.output_checks = output.score;
        details.output_checks = output;
      } else if (outputChecks.length) {
        scores.output_checks = 0;
        details.output_checks = { score: 0, reason: 'build failed' };
      }
    }
  }

  const values = Object.values(scores);
  const reward = { ...scores, reward: values.length ? values.reduce((a, b) => a + b, 0) / values.length : 1 };

  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, 'reward.json'), `${JSON.stringify(reward, null, 2)}\n`);
  writeFileSync(join(OUTPUT_DIR, 'details.json'), `${JSON.stringify(details, null, 2)}\n`);
}

main();
