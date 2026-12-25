import test from "node:test";
import assert from "node:assert/strict";

const folder = process.env.CHECK === "solutions" ? "solutions" : "exercises";
const { withSong } = await import(`../${folder}/07-copy-a-playlist.js`);

test("7. Copy a Playlist", () => {
  const road = { name: "Road trip", songs: ["One", "Two"] };
  const longer = withSong(road, "Three");
  assert.deepEqual(longer.songs, ["One", "Two", "Three"]);
  assert.deepEqual(road.songs, ["One", "Two"], "the first playlist should not change");
});
