import test from "node:test";
import assert from "node:assert/strict";

const folder = process.env.CHECK === "solutions" ? "solutions" : "exercises";
const { totalScore } = await import(`../${folder}/01-running-score.js`);

test("1. Running Score", () => {
  assert.equal(totalScore([5, 8, 2]), 15);
  assert.equal(totalScore([7]), 7);
  assert.equal(totalScore([]), 0);
});
