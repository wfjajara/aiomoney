#!/usr/bin/env node
// Structural gate for aiomoney — a declared identity placeholder (no own
// product code/tests by design; see docs/operations/verification.md).
// Zero dependencies (stdlib only). Estate MUST-FAIL list (2026-12-13
// standard): missing required surface (incl. docs/security/,
// docs/reports/ exception, docs/decisions/ index), mojibake/U+FFFD in
// living docs, tracked secret files, duplicate ADR ids, missing
// docs/README links, nonconformant backlog format.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
let failed = 0;

function ok(name, cond, detail = "") {
  console.log(`${cond ? "OK" : "FAIL"}  ${name}${detail ? ` - ${detail}` : ""}`);
  if (!cond) failed++;
}

function run(cmd, args, opts = {}) {
  const r = spawnSync(cmd, args, { encoding: "utf8", ...opts });
  return { status: r.status ?? 1, stdout: r.stdout || "", stderr: r.stderr || "" };
}

// 1) required files (P1 standard surface for a placeholder repo)
const required = [
  "README.md",
  "package.json",
  ".nvmrc",
  ".editorconfig",
  "CHANGELOG.md",
  "CONTRIBUTING.md",
  "SECURITY.md",
  "LICENSE",
  ".env.example",
  "scripts/verify.mjs",
  "docs/README.md",
  "docs/operations/backlog.md",
  "docs/operations/verification.md",
  "docs/operations/env-baseline.md",
  "docs/operations/aiox-runtime.md",
  "docs/architecture/ARCHITECTURE.md",
  "docs/security/README.md",
  "docs/reports/README.md",
  "docs/decisions/README.md",
  ".gitattributes",
  ".gitignore",
  ".github/CODEOWNERS",
  ".github/workflows/ci.yml",
  ".github/dependabot.yml",
];
for (const rel of required) ok(`exists ${rel}`, fs.existsSync(path.join(root, rel)));

// 2) placeholder + identity guards: README must stay a substantive identity
//    doc with the placeholder status (regression guard for the 1-line stub)
const readmePath = path.join(root, "README.md");
const readme = fs.existsSync(readmePath) ? fs.readFileSync(readmePath, "utf8") : "";
ok("README is not the 1-line stub", readme.trim().length > 1000);
ok("README declares placeholder status", /placeholder/i.test(readme));
ok("README references Notion canonical DOC-07", readme.includes("DOC-07"));

// 3) docs index guards (estate template): the 3 required links and the
//    fixed 7-section order (Estado honesto, Operacao, Arquitetura,
//    Seguranca, Reports, Fora de docs/, Convencao) — accents normalized
//    for the heading search so wording stays free to evolve.
const docsIndexPath = path.join(root, "docs/README.md");
const docsIndex = fs.existsSync(docsIndexPath)
  ? fs.readFileSync(docsIndexPath, "utf8")
  : "";
ok("docs/README links operations/backlog.md", docsIndex.includes("operations/backlog.md"));
ok(
  "docs/README links operations/verification.md",
  docsIndex.includes("operations/verification.md")
);
ok("docs/README links SECURITY.md", docsIndex.includes("SECURITY.md"));
const stripAccents = (s) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const indexNorm = stripAccents(docsIndex);
const sectionOrder = [
  "estado honesto",
  "operacao / status",
  "arquitetura",
  "seguranca",
  "reports",
  "fora de docs/",
  "convencao",
];
const sectionPos = sectionOrder.map((h) => indexNorm.indexOf(`## ${h}`));
ok(
  "docs/README 7-section template order",
  sectionPos.every((p) => p >= 0) &&
    sectionPos.every((p, i) => i === 0 || p > sectionPos[i - 1]),
  sectionPos.map((p) => (p >= 0 ? "found" : "missing")).join(",")
);

// 4) strict UTF-8 + living-docs mojibake guard (URLs ignored)
const livingDocs = [
  "README.md",
  "CHANGELOG.md",
  "CONTRIBUTING.md",
  "SECURITY.md",
  "docs/README.md",
  "docs/operations/backlog.md",
  "docs/operations/verification.md",
  "docs/operations/env-baseline.md",
  "docs/operations/aiox-runtime.md",
  "docs/architecture/ARCHITECTURE.md",
  "docs/security/README.md",
  "docs/reports/README.md",
  "docs/decisions/README.md",
];
const decoder = new TextDecoder("utf-8", { fatal: true });
for (const rel of livingDocs) {
  const p = path.join(root, rel);
  if (!fs.existsSync(p)) continue;
  let text = null;
  try {
    text = decoder.decode(fs.readFileSync(p));
  } catch {
    text = null;
  }
  ok(`strict UTF-8 decode ${rel}`, text !== null);
  if (text !== null) {
    const noUrls = text.replace(/https?:\/\/\S+/g, "");
    const mojibake =
      noUrls.includes("\uFFFD") ||
      /[A-Za-z]\?[a-z]/.test(noUrls) || // lost accent, e.g. "manuten?o" runs
      /[A-Za-z]\?\?[a-z]/.test(noUrls) || // double-? lost-accent run
      /Ã[^\sA-Za-z0-9]/.test(noUrls) || // classic UTF-8-as-Latin1 mojibake
      /Â[^\sA-Za-z0-9]/.test(noUrls);
    ok(`no mojibake/U+FFFD in ${rel}`, !mojibake);
  }
}

// 5) no secret-bearing files tracked by git (denylist wider than .env)
//    and .env.example must not carry filled secret values.
const tracked = run("git", ["ls-files"], { cwd: root });
const trackedFiles =
  tracked.status === 0 ? tracked.stdout.split(/\r?\n/).filter(Boolean) : [];
const secretTracked = trackedFiles.filter(
  (f) =>
    (/^\.env($|\.)/.test(f) && f !== ".env.example") ||
    /\.pem$/i.test(f) ||
    /\.key$/i.test(f) ||
    /(^|\/)credentials\.json$/i.test(f) ||
    /(^|\/)\.npmrc$/i.test(f)
);
ok(
  ".env/secret files not tracked by git",
  tracked.status === 0 && secretTracked.length === 0,
  secretTracked.join(", ")
);
const envExamplePath = path.join(root, ".env.example");
if (fs.existsSync(envExamplePath)) {
  const filledSecrets = fs
    .readFileSync(envExamplePath, "utf8")
    .split(/\r?\n/)
    .map((l) => l.match(/^([A-Z0-9_]+)\s*=\s*(\S.*)$/))
    .filter(Boolean)
    .filter((m) => /(KEY|TOKEN|SECRET|PASSWORD|_DSN)$/.test(m[1]))
    .map((m) => m[1]);
  ok(
    ".env.example secret keys are empty",
    filledSecrets.length === 0,
    filledSecrets.join(", ")
  );
}

// 6) backlog estate format: Estado atual < Registro datado < Pendente
//    (externo), and no prohibited standalone Baseline section.
const backlogPath = path.join(root, "docs/operations/backlog.md");
const backlog = fs.existsSync(backlogPath)
  ? fs.readFileSync(backlogPath, "utf8")
  : "";
const backlogNorm = stripAccents(backlog);
const bPos = ["estado atual", "registro datado", "pendente (externo)"].map((h) =>
  backlogNorm.indexOf(`## ${h}`)
);
ok(
  "backlog estate format (Estado atual / Registro datado / Pendente externo)",
  bPos.every((p) => p >= 0) && bPos[0] < bPos[1] && bPos[1] < bPos[2]
);
ok("backlog has no prohibited Baseline section", !/^## Baseline/m.test(backlog));

// 7) ADR ids unique across the ADR homes when they exist.
const adrIds = new Map();
for (const dir of ["docs/decisions", "docs/architecture/adr"]) {
  const abs = path.join(root, dir);
  if (!fs.existsSync(abs)) continue;
  for (const f of fs.readdirSync(abs)) {
    const m = f.match(/ADR-(\d+)/i);
    if (!m) continue;
    const id = m[1];
    if (!adrIds.has(id)) adrIds.set(id, []);
    adrIds.get(id).push(`${dir}/${f}`);
  }
}
const dupAdr = [...adrIds.entries()].filter(([, v]) => v.length > 1);
ok(
  "no duplicate ADR ids",
  dupAdr.length === 0,
  dupAdr.map(([k, v]) => `${k}: ${v.join(", ")}`).join("; ")
);

console.log("NOTE  placeholder repo: no product tests/lint/build by design (see docs/operations/verification.md)");
console.log(failed === 0 ? "\nALL OK" : `\n${failed} CHECK(S) FAILED`);
process.exit(failed === 0 ? 0 : 1);
