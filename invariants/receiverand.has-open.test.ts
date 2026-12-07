import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  emptyBook,
  hasOpenJobs,
  isAllResolved,
  isIdleBook,
  openJob,
  receiverand,
} from "./receiverand.ts";

describe("hasOpenJobs", () => {
  it("is true after openJob and false after resolve", () => {
    let book = emptyBook("pxrngdapp");
    assert.equal(hasOpenJobs(book), false);
    book = openJob(book, { id: "1", assoc: "demo" });
    assert.equal(hasOpenJobs(book), true);
    assert.equal(isIdleBook(book), false);
    book = receiverand(book, {
      caller: "orng.wax",
      jobId: "1",
      entropyHex: "aabbccdd",
    });
    assert.equal(hasOpenJobs(book), false);
    assert.equal(isAllResolved(book), true);
  });
});
