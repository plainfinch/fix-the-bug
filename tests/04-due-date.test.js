import test from "node:test";
import assert from "node:assert/strict";

const folder = process.env.CHECK === "solutions" ? "solutions" : "exercises";
const { dueDate } = await import(`../${folder}/04-due-date.js`);

test("4. Due Date", () => {
  const borrowed = new Date("2026-01-25T00:00:00Z");
  const due = dueDate(borrowed, 14);
  assert.equal(due.toISOString().slice(0, 10), "2026-02-08");
  assert.equal(borrowed.toISOString().slice(0, 10), "2026-01-25", "the borrowed date should not change");
});
