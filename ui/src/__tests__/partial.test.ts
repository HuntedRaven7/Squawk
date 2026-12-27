import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { stabilizePartial } from "../partial";

describe("stabilizePartial", () => {
  it("keeps unchanged words stable and marks the tail tentative", () => {
    expect(stabilizePartial("hello world", "hello world local")).toEqual({
      stable: "hello world ",
      tentative: "local",
    });
    expect(stabilizePartial("hello wor", "hello world")).toEqual({
      stable: "hello ",
      tentative: "world",
    });
  });

  it("never drops or invents words from the latest partial", () => {
    fc.assert(
      fc.property(
        fc.string({ maxLength: 80, unit: "grapheme-ascii" }),
        fc.string({ maxLength: 80, unit: "grapheme-ascii" }),
        (prev, next) => {
          const result = stabilizePartial(prev, next);
          expect(`${result.stable}${result.tentative}`.trim()).toBe(
            next.trim().replace(/\s+/g, " "),
          );
        },
      ),
      { numRuns: 256 },
    );
  });
});
