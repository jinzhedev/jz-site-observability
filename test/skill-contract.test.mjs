import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, readdirSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = (path) => readFileSync(join(root, path), "utf8");
const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
  if ([".git", "node_modules", ".venv", "work"].includes(entry.name)) return [];
  const path = join(dir, entry.name);
  return entry.isDirectory() ? walk(path) : [path];
});

test("router, metadata, actions, and source map", () => {
  const pkg = JSON.parse(read("package.json"));
  const actions = JSON.parse(read("evals/actions.json"));
  const skill = read("SKILL.md");
  assert.match(skill, new RegExp(`^name: ${pkg.name}$`, "m"));
  assert.match(read("agents/openai.yaml"), new RegExp(`\\$${pkg.name}`));
  for (const action of actions.actions) {
    assert.match(skill, new RegExp(action.name));
    assert.ok(statSync(join(root, action.reference)).isFile());
  }
  const map = JSON.parse(read("evals/source-map.json"));
  for (const item of map.files) assert.ok(statSync(join(root, item.target)).isFile(), item.target);
});

test("published text has no machine-specific user path or nested SKILL", () => {
  assert.deepEqual(readdirSync(root).filter((name) => name === "SKILL.md"), ["SKILL.md"]);
  for (const path of walk(root)) {
    if (!/\.(md|ya?ml|json|toml|py|mjs|js|ts|tsx|sh|css|env)$/.test(path)) continue;
    const text = readFileSync(path, "utf8");
    assert.doesNotMatch(text, /\/Users\/[A-Za-z0-9._-]+\//, path);
    assert.doesNotMatch(text, /Google\/Chrome\/Profile \d+/, path);
  }
});

test("bundled scripts parse without external writes", (t) => {
  const cache = mkdtempSync(join(tmpdir(), "jz-merged-skill-"));
  t.after(() => rmSync(cache, { recursive: true, force: true }));
  for (const path of walk(join(root, "scripts"))) {
    let result;
    if (path.endsWith(".py")) result = spawnSync("python3", ["-m", "py_compile", path], { encoding: "utf8", env: { ...process.env, PYTHONPYCACHEPREFIX: cache } });
    else if (path.endsWith(".mjs") || path.endsWith(".js")) result = spawnSync(process.execPath, ["--check", path], { encoding: "utf8" });
    else if (path.endsWith(".sh")) result = spawnSync("bash", ["-n", path], { encoding: "utf8" });
    else continue;
    assert.equal(result.status, 0, `${path}: ${result.stderr}`);
  }
});
