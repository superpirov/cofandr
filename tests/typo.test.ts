import assert from "node:assert/strict";
import test from "node:test";
import { typo } from "../src/lib/typo";

const NBSP = "\u00A0";

test("preposition sticks to the next word", () => {
  assert.equal(typo("сегодня в Тюмени солнечно"), `сегодня в${NBSP}Тюмени солнечно`);
  assert.equal(typo("крикну — а в ответ тишина"), `крикну${NBSP}— а${NBSP}в${NBSP}ответ тишина`);
});

test("dash does not start a line", () => {
  assert.equal(
    typo("запуск — это не только кофе"),
    `запуск${NBSP}— это не${NBSP}только кофе`,
  );
});

test("long words are untouched", () => {
  assert.equal(typo("кофейня открывается весной"), "кофейня открывается весной");
});
