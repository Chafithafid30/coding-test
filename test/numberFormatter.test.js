import test from "node:test";
import assert from "node:assert/strict";
import { formatNumber, generateReverseNumberOutput, isPrime } from "../src/numberFormatter.js";

test("isPrime returns true only for prime numbers", () => {
  assert.equal(isPrime(1), false);
  assert.equal(isPrime(2), true);
  assert.equal(isPrime(3), true);
  assert.equal(isPrime(4), false);
  assert.equal(isPrime(97), true);
  assert.equal(isPrime(100), false);
});

test("formatNumber follows FooBar rules", () => {
  assert.equal(formatNumber(15), "FooBar");
  assert.equal(formatNumber(9), "Foo");
  assert.equal(formatNumber(10), "Bar");
  assert.equal(formatNumber(8), "8");
});

test("generateReverseNumberOutput skips prime numbers and prints horizontally", () => {
  assert.equal(generateReverseNumberOutput(1, 10), "Bar, Foo, 8, Foo, 4, 1");
});
