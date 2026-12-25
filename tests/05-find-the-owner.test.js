import test from "node:test";
import assert from "node:assert/strict";

const folder = process.env.CHECK === "solutions" ? "solutions" : "exercises";
const { ownerOf } = await import(`../${folder}/05-find-the-owner.js`);

test("5. Find the Owner", () => {
  const dogs = [{ tag: 41, owner: "Priya" }, { tag: 52, owner: "Tom" }];
  assert.equal(ownerOf(dogs, 52), "Tom");
  assert.equal(ownerOf(dogs, 99), "No owner found");
});
