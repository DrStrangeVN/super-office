#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SKILL_ROOT = path.join(ROOT, "skills/super-office");
const CATALOG_PATH = path.join(SKILL_ROOT, "companions/recommender/catalog.json");

function normalize(str) {
  return String(str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9\s/-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function parseArgs(argv) {
  const opts = {
    query: "",
    format: "auto",
    type: "",
    json: false,
    list: false,
    selfTest: false,
    help: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--query" || a === "-q") opts.query = argv[++i] || "";
    else if (a === "--format" || a === "-f") opts.format = (argv[++i] || "auto").toLowerCase();
    else if (a === "--type" || a === "-t") opts.type = argv[++i] || "";
    else if (a === "--json") opts.json = true;
    else if (a === "--list") opts.list = true;
    else if (a === "--self-test") opts.selfTest = true;
    else if (a === "--help" || a === "-h") opts.help = true;
    else if (!a.startsWith("-") && !opts.query) opts.query = a;
  }
  return opts;
}

function inferFormat(queryNorm, explicitFormat) {
  if (explicitFormat && explicitFormat !== "auto") return explicitFormat;
  if (/\b(pptx|powerpoint|slide|slides|keynote|pitch deck|thuyet trinh)\b/.test(queryNorm)) return "pptx";
  if (/\b(xlsx|excel|bang tinh|dong tien|cashflow|bang luong|payroll|pivot)\b/.test(queryNorm)) return "xlsx";
  if (/\b(pdf|ocr|docling|scan)\b/.test(queryNorm)) return "pdf";
  return "docx";
}

function scoreArchetype(arch, queryNorm, fmt) {
  let score = 0;
  const matchedKeywords = [];

  for (const kw of arch.keywords || []) {
    const kwNorm = normalize(kw);
    if (!kwNorm) continue;
    const escaped = kwNorm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const wholeWordRe = new RegExp(`(?:^|\\s)${escaped}(?:$|\\s)`);
    if (wholeWordRe.test(queryNorm)) {
      const weight = kwNorm.includes(" ") ? 6 : 4;
      score += weight;
      matchedKeywords.push(kw);
    } else if (kwNorm.length >= 4 && queryNorm.includes(kwNorm)) {
      score += 2;
      matchedKeywords.push(kw);
    }
  }

  if (fmt !== "auto" && (arch.formats || []).includes(fmt)) {
    score += 2;
  }

  return { score, matchedKeywords };
}

function recommend(catalog, opts) {
  const queryNorm = normalize(opts.query);
  const format = inferFormat(queryNorm, opts.format);

  let chosen = null;
  let scoreInfo = { score: 0, matchedKeywords: [] };

  if (opts.type) {
    chosen = catalog.archetypes.find((a) => a.id === opts.type);
    if (!chosen) {
      throw new Error(`Unknown archetype "${opts.type}". Run with --list to see valid IDs.`);
    }
    scoreInfo = { score: 100, matchedKeywords: [opts.type] };
  } else {
    const ranked = catalog.archetypes
      .map((arch) => ({ arch, ...scoreArchetype(arch, queryNorm, format) }))
      .sort((a, b) => b.score - a.score);

    chosen = ranked[0].arch;
    scoreInfo = { score: ranked[0].score, matchedKeywords: ranked[0].matchedKeywords };

    if (scoreInfo.score <= 2 && !queryNorm) {
      const fallbackId =
        format === "pptx"
          ? "ppt-apple-keynote"
          : format === "xlsx"
          ? "excel-financial-model"
          : format === "pdf"
          ? "pdf-ocr-convert-fill"
          : "vn-cong-van-nd30";
      chosen = catalog.archetypes.find((a) => a.id === fallbackId) || chosen;
    }
  }

  const preset = catalog.presets[chosen.primaryPreset];

  return {
    query: opts.query,
    format,
    archetype: {
      id: chosen.id,
      title: chosen.title,
      confidenceScore: scoreInfo.score,
      matchedKeywords: scoreInfo.matchedKeywords,
    },
    primaryPreset: {
      id: chosen.primaryPreset,
      ...preset,
    },
    readFirst: [
      "overrides/preferences.md",
      preset.file,
      ...(chosen.templateRefs || []),
    ],
    engineRefs: chosen.engineRefs,
    rules: chosen.rules,
  };
}

function printHuman(res) {
  console.log("=== super-office Recommendation ===");
  if (res.query) console.log(`Query:       ${res.query}`);
  console.log(`Format:      ${res.format}`);
  console.log(`Archetype:   ${res.archetype.title} (${res.archetype.id})`);
  if (res.archetype.matchedKeywords.length > 0) {
    console.log(`Matched:     ${res.archetype.matchedKeywords.join(", ")}`);
  }
  console.log(`Preset:      ${res.primaryPreset.name} -> ${res.primaryPreset.file}`);
  console.log(`Style Spec:  ${res.primaryPreset.styleNote}`);
  console.log("");
  console.log("Read Only These Files (Progressive Disclosure):");
  for (const f of [...new Set(res.readFirst)]) console.log(`  - ${f}`);
  for (const f of res.engineRefs) console.log(`  - ${f}`);
  console.log("");
  console.log("Mandatory Office & Legal Rules:");
  for (const r of res.rules) console.log(`  * ${r}`);
}

function runSelfTest(catalog) {
  const errors = [];
  for (const [id, p] of Object.entries(catalog.presets)) {
    const fp = path.join(SKILL_ROOT, p.file);
    if (!fs.existsSync(fp)) errors.push(`Missing preset file for "${id}": ${p.file}`);
  }
  for (const a of catalog.archetypes) {
    for (const ref of [...(a.templateRefs || []), ...(a.engineRefs || [])]) {
      if (!fs.existsSync(path.join(SKILL_ROOT, ref))) {
        errors.push(`Archetype "${a.id}" references missing file: ${ref}`);
      }
    }
  }

  const probes = [
    { query: "soan cong van hanh chinh chuan nghi dinh 30", format: "docx", expect: "vn-cong-van-nd30" },
    { query: "mau hop dong lao dong nhan vien thu viec", format: "docx", expect: "vn-hop-dong-lao-dong" },
    { query: "lap file excel dong tien du an va p&l", format: "xlsx", expect: "excel-financial-model" },
    { query: "lam slide powerpoint toi gian dep kieu apple", format: "pptx", expect: "ppt-apple-keynote" },
    { query: "ra soat dieu khoan rui ro hop dong dich vu", format: "docx", expect: "vn-contract-review-audit" },
    { query: "lam giay uy quyen va phu luc hop dong", format: "docx", expect: "vn-phu-luc-uy-quyen" },
    { query: "doc va ghi du lieu google sheets va gmail", format: "xlsx", expect: "google-workspace-ops" },
    { query: "tao slidev markdown cho buoi tech talk", format: "html", expect: "slidev-marp-tech-deck" },
    { query: "viet cv resume chuan ats xin viec", format: "docx", expect: "resume-cv-hr-pack" },
  ];

  for (const p of probes) {
    const out = recommend(catalog, p);
    if (out.archetype.id !== p.expect) {
      errors.push(`Probe "${p.query}" expected "${p.expect}", got "${out.archetype.id}"`);
    }
  }

  if (errors.length > 0) {
    console.error("Recommender self-test failed:");
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log(
    `Recommender self-test passed: ${Object.keys(catalog.presets).length} presets, ${catalog.archetypes.length} archetypes, and ${probes.length} probe queries verified.`
  );
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    console.log(
      "Usage: super-office-recommend [--query \"...\"] [--format docx|xlsx|pptx|pdf|html] [--type <id>] [--json] [--list] [--self-test]"
    );
    return;
  }

  const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, "utf8"));

  if (opts.selfTest) {
    runSelfTest(catalog);
    return;
  }

  if (opts.list) {
    console.log("=== Office & Minimalist Slide Presets (8) ===");
    for (const [id, p] of Object.entries(catalog.presets)) {
      console.log(`  - ${id.padEnd(26)} ${p.name} [${p.formatDefault}]`);
    }
    console.log("\n=== Archetypes (16) ===");
    for (const a of catalog.archetypes) {
      console.log(`  - ${a.id.padEnd(26)} -> ${a.primaryPreset} [${a.formats.join(", ")}]`);
    }
    return;
  }

  const res = recommend(catalog, opts);
  if (opts.json) {
    console.log(JSON.stringify(res, null, 2));
  } else {
    printHuman(res);
  }
}

main();
