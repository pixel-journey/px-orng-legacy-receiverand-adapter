import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  emptyBook,
  openJob,
  openJobCount,
  receiverand,
  resolvedJobCount,
} from "./receiverand.ts";

describe("resolvedJobCount", () => {
  it("moves from 0 to 1 after orng.wax resolves", () => {
    let book = emptyBook("pxrngdapp");
    book = openJob(book, { id: "1", assoc: "round-a" });
    assert.equal(openJobCount(book), 1);
    assert.equal(resolvedJobCount(book), 0);
    book = receiverand(book, {
      caller: "orng.wax",
      jobId: "1",
      entropyHex: "aabbccdd",
    });
    assert.equal(openJobCount(book), 0);
    assert.equal(resolvedJobCount(book), 1);
  });
});
