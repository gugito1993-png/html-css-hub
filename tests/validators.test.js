const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

class TestDOMParser {
  parseFromString(markup) {
    const match = String(markup).match(/<!doctype\s+([^\s>]+)([^>]*)>/i);
    if (!match) return { doctype: null };

    const publicId = match[2].match(/\bpublic\s+["']([^"']*)["']/i)?.[1] || "";
    const systemId = match[2].match(/\bsystem\s+["']([^"']*)["']/i)?.[1] || "";
    return {
      doctype: { name: match[1], publicId, systemId },
    };
  }
}

const context = { window: {}, DOMParser: TestDOMParser };
const source = fs.readFileSync(path.join(__dirname, "..", "engine", "validators.js"), "utf8");
vm.runInNewContext(source, context);
const validators = context.window.ArcadeValidators;

test("validates title fill answers with normalized HTML whitespace and casing", () => {
  const question = { type: "code-fill", expected: "<title>ჩემი გვერდი</title>" };

  assert.equal(validators.validateQuizAnswer(question, "<title>ჩემი გვერდი</title>"), true);
  assert.equal(validators.validateQuizAnswer(question, "  <TITLE>  ჩემი   გვერდი </TITLE>  "), true);
  assert.equal(validators.validateQuizAnswer(question, ""), false);
});

test("does not treat an empty multiple-choice answer as option zero", () => {
  const question = { type: "mcq", correctAnswer: 0 };

  assert.equal(validators.validateQuizAnswer(question, 0), true);
  assert.equal(validators.validateQuizAnswer(question, "0"), true);
  assert.equal(validators.validateQuizAnswer(question, ""), false);
  assert.equal(validators.validateQuizAnswer(question, "   "), false);
  assert.equal(validators.validateQuizAnswer(question, 0.5), false);
});

test("checks for the modern HTML doctype and accepts case-insensitive syntax", () => {
  const check = [{ type: "doctype", expected: "html", label: "doctype", hint: "" }];
  const passes = (markup) => validators.validatePractice(markup, check).passed;

  assert.equal(passes("<!DOCTYPE html><html></html>"), true);
  assert.equal(passes("<!doctype HTML><html></html>"), true);
  assert.equal(passes(""), false);
  assert.equal(passes('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01//EN"><html></html>'), false);
});
