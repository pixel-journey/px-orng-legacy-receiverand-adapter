import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { emptyBook, openJob, openJobCount, receiverand } from "./receiverand.ts";

describe("openJobCount", () => {
  it("is 1 after open and 0 after resolve", () => {
    let book = openJob(emptyBook("pxrngdapp"), { id: "1", assoc: "roll" });
    assert.equal(openJobCount(book), 1);
    book = receiverand(book, {
      caller: "orng.wax",
      jobId: "1",
      entropyHex: "abcdef01",
    });
    assert.equal(openJobCount(book), 0);
  });
});
