const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const context = { window: {} };
const source = fs.readFileSync(path.join(__dirname, "..", "engine", "scoring.js"), "utf8");
vm.runInNewContext(source, context);
const scoring = context.window.ArcadeScoring;

test("awards stars at the requested score thresholds", () => {
  assert.deepEqual([49, 50, 69, 70, 99, 100].map(scoring.getStars), [0, 1, 1, 2, 2, 3]);
});

test("includes practice in a level score", () => {
  assert.equal(scoring.calculateLevelScore(2, 3, true), 80);
  assert.equal(scoring.calculateLevelScore(3, 3, false), 60);
});

test("scores chapter assessments as a percentage", () => {
  assert.equal(scoring.calculateAssessmentScore(4, 5), 80);
});

test("rating adds each level's best score once", () => {
  assert.equal(scoring.calculateRatingScore([100, 80, null, 50, null]), 230);
});

test("repeat attempts award only one point unless the best improves", () => {
  assert.equal(scoring.calculateXpReward(null, 65), 65);
  assert.equal(scoring.calculateXpReward(65, 65), 1);
  assert.equal(scoring.calculateXpReward(65, 40), 1);
  assert.equal(scoring.calculateXpReward(65, 80), 15);
});
