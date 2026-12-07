import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { emptyBook, isIdleBook, openJob, openJobCount } from "./receiverand.ts";

describe("isIdleBook", () => {
  it("is true on emptyBook and false after openJob", () => {
    const empty = emptyBook("pxrngdapp");
    assert.equal(isIdleBook(empty), true);
    const next = openJob(empty, { id: "1", assoc: "a" });
    assert.equal(openJobCount(next), 1);
    assert.equal(isIdleBook(next), false);
  });
});
