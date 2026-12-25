import test from "node:test";
import assert from "node:assert/strict";

const folder = process.env.CHECK === "solutions" ? "solutions" : "exercises";
const { forecast } = await import(`../${folder}/09-backup-weather.js`);

test("9. Backup Weather", async () => {
  assert.equal(await forecast(async () => "Sunny"), "Sunny");
  assert.equal(await forecast(async () => { throw new Error("offline"); }), "Forecast unavailable");
});
