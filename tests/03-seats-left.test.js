import test from "node:test";
import assert from "node:assert/strict";

const folder = process.env.CHECK === "solutions" ? "solutions" : "exercises";
const { seatsLabel } = await import(`../${folder}/03-seats-left.js`);

test("3. Seats Left", () => {
  assert.equal(seatsLabel({ seatsLeft: 12 }), "Seats left: 12");
  assert.equal(seatsLabel({}), "Seats left: unknown");
  assert.equal(seatsLabel({ seatsLeft: 0 }), "Seats left: 0");
});
