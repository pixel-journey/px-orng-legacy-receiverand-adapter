import assert from "node:assert/strict";
import test from "node:test";
import { emptyBook, openJob, openJobCount, receiverand } from "./receiverand.ts";

test("resolving one open job frees a slot, and nine hex digits are enough", () => {
  let book = emptyBook("pxrngdapp");
  for (let i = 1; i <= 32; i++) {
    book = openJob(book, { id: String(i), assoc: "a" });
  }
  assert.throws(
    () => receiverand(book, { caller: "orng.wax", jobId: "1", entropyHex: "abcdef0" }),
    /bad entropy/,
  );
  book = receiverand(book, {
    caller: "orng.wax",
    jobId: "1",
    entropyHex: "abcdef012",
  });
  assert.equal(book.jobs[0]?.entropy, "abcdef012");
  book = openJob(book, { id: "33", assoc: "b" });
  assert.equal(book.jobs.length, 33);
  assert.equal(openJobCount(book), 32);
  assert.throws(() => openJob(book, { id: "01", assoc: "c" }), /bad id/);
});
