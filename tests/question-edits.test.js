const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const context = { window: {} };
const source = fs.readFileSync(path.join(__dirname, "..", "engine", "question-edits.js"), "utf8");
vm.runInNewContext(source, context);
const questionEdits = context.window.ArcadeQuestionEdits;

test("applies editable fields without dropping question metadata and can restore the original", () => {
  const original = {
    type: "mcq",
    prompt: "საწყისი კითხვა",
    answers: ["ერთი", "ორი", "სამი"],
    correctAnswer: 0,
  };
  const question = JSON.parse(JSON.stringify(original));

  questionEdits.applyQuestionEdit(question, original, {
    prompt: "შესწორებული კითხვა",
    correctAnswer: 2,
  });

  assert.equal(question.type, "mcq");
  assert.deepEqual(Array.from(question.answers), original.answers);
  assert.equal(question.prompt, "შესწორებული კითხვა");
  assert.equal(question.correctAnswer, 2);

  questionEdits.applyQuestionEdit(question, original);
  assert.deepEqual(JSON.parse(JSON.stringify(question)), original);
});
