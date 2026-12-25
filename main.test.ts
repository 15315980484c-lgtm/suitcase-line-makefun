import { test } from "node:test";
import assert from "node:assert/strict";
import { LINE } from "./main.ts";

test("LINE is 1-160 characters", () => {
  assert.ok(LINE.length >= 1, "line must not be empty");
  assert.ok(LINE.length <= 160, `line is ${LINE.length} chars, over 160`);
});

test("LINE is a single line", () => {
  assert.ok(!LINE.includes("\n"), "line must not contain a newline");
  assert.ok(!LINE.includes("\r"), "line must not contain a carriage return");
});
