import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  emptyBook,
  isAllResolved,
  isEmptyBook,
  openJob,
  receiverand,
} from "./receiverand.ts";

describe("isAllResolved", () => {
  it("is false while open and true after resolve", () => {
    let book = emptyBook("pxrngdapp");
    assert.equal(isEmptyBook(book), true);
    assert.equal(isAllResolved(book), false);
    book = openJob(book, { id: "1", assoc: "lobby" });
    assert.equal(isAllResolved(book), false);
    book = receiverand(book, {
      caller: "orng.wax",
      jobId: "1",
      entropyHex: "aabbccdd",
    });
    assert.equal(isAllResolved(book), true);
  });
});
