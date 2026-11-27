import assert from "node:assert";
import { test } from "node:test";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();

function read(rel) {
  return readFileSync(join(root, rel), "utf8");
}

function stripMarkdown(text) {
  return text
    .replace(/#{1,6}\s+/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/`{1,3}[^`]*`{1,3}/g, " ")
    .replace(/[*_~>]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function wordCount(text) {
  return stripMarkdown(text).split(/\s+/).filter(Boolean).length;
}

test("LICENSE exists with exact copyright line", () => {
  assert.ok(existsSync(join(root, "LICENSE")), "LICENSE file is missing");
  const license = read("LICENSE");
  assert.ok(
    license.includes("Copyright (c) 2026 Asdale Dynamics, LLC"),
    "LICENSE must contain the exact copyright line"
  );
});

test("README exists with Usage section and copy-paste commands", () => {
  assert.ok(existsSync(join(root, "README.md")), "README.md is missing");
  const readme = read("README.md");
  assert.ok(readme.includes("## Usage"), "README must have a Usage section");
  assert.ok(/```[\s\S]*?```/.test(readme), "README must include copy-paste command blocks");
  assert.ok(readme.includes("node --test test/validate.js"), "README should document how to run tests");
  assert.ok(readme.includes("Asdale Dynamics, LLC"), "README must credit Asdale Dynamics, LLC");
});

test("docs contains at least 3 markdown guide files", () => {
  const docsDir = join(root, "docs");
  assert.ok(existsSync(docsDir), "docs directory is missing");
  const mdFiles = readdirSync(docsDir).filter((f) => f.endsWith(".md"));
  assert.ok(mdFiles.length >= 3, `expected 3+ docs, found ${mdFiles.length}`);
});

test("docs total word count is 3000+", () => {
  const docsDir = join(root, "docs");
  const total = readdirSync(docsDir)
    .filter((f) => f.endsWith(".md"))
    .reduce((sum, f) => sum + wordCount(read(join("docs", f))), 0);
  assert.ok(total >= 3000, `docs total word count is ${total}, need 3000+`);
});

test("site HTML files exist with working local links", () => {
  const siteDir = join(root, "site");
  assert.ok(existsSync(siteDir), "site directory is missing");
  const pages = ["index.html", "manual.html", "handout.html", "session.html"];
  for (const page of pages) {
    assert.ok(existsSync(join(siteDir, page)), `${page} is missing`);
    const html = read(join("site", page));
    for (const other of pages) {
      if (other !== page) {
        assert.ok(
          html.includes(`href="${other}"`),
          `${page} must link locally to ${other}`
        );
      }
    }
    assert.ok(html.includes("Asdale Dynamics, LLC"), `${page} must credit Asdale Dynamics, LLC`);
  }
});

test("no stubs, TODOs, or placeholder content in source files", () => {
  const files = [];
  for (const dir of ["docs", "site", "test"]) {
    const d = join(root, dir);
    if (existsSync(d)) {
      for (const f of readdirSync(d)) {
        files.push(join(dir, f));
      }
    }
  }
  files.push("README.md", "LICENSE");
  const pattern = /TODO|FIXME|placeholder|Lorem ipsum|XXX/gi;
  for (const file of files) {
    if (file === "test/validate.js") continue;
    const text = read(file);
    assert.ok(!pattern.test(text), `${file} contains stub or placeholder content`);
  }
});
