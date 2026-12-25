import test from "node:test";
import assert from "node:assert/strict";

const folder = process.env.CHECK === "solutions" ? "solutions" : "exercises";
const { nameTags } = await import(`../${folder}/06-name-tags.js`);

test("6. Name Tags", () => {
  assert.deepEqual(nameTags(["Ana", "Lee"]), ["Hello, my name is Ana", "Hello, my name is Lee"]);
  assert.deepEqual(nameTags([]), []);
});
