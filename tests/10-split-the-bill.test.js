import test from "node:test";
import assert from "node:assert/strict";

const folder = process.env.CHECK === "solutions" ? "solutions" : "exercises";
const { splitBill } = await import(`../${folder}/10-split-the-bill.js`);

test("10. Split the Bill", () => {
  assert.deepEqual(splitBill(9000, 3), [3000, 3000, 3000]);
  assert.deepEqual(splitBill(10000, 3), [3334, 3333, 3333]);
  assert.deepEqual(splitBill(200, 3), [67, 67, 66]);
});
