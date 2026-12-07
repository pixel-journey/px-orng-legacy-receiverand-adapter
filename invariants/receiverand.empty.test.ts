import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { emptyBook, isEmptyBook, isIdleBook, openJob } from "./receiverand.ts";

describe("isEmptyBook", () => {
  it("is true on emptyBook and false after openJob", () => {
    const book = emptyBook("pxrngdapp");
    assert.equal(isEmptyBook(book), true);
    assert.equal(isIdleBook(book), true);
    const next = openJob(book, { id: "1", assoc: "round-1" });
    assert.equal(isEmptyBook(next), false);
    assert.equal(isIdleBook(next), false);
  });
});
