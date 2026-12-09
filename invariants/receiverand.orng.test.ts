import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { isOrngCaller, ORNG_ACCOUNT } from "./receiverand.ts";

describe("isOrngCaller", () => {
  it("matches only the orng.wax string", () => {
    assert.equal(ORNG_ACCOUNT, "orng.wax");
    assert.equal(isOrngCaller("orng.wax"), true);
    assert.equal(isOrngCaller("alice"), false);
    assert.equal(isOrngCaller("orng.wa"), false);
  });
});
