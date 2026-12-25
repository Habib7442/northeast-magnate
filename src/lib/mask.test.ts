import { describe, expect, it } from "vitest";
import { maskSensitiveNumbers as mask } from "./mask";

describe("maskSensitiveNumbers", () => {
  it.each([
    ["my aadhaar is 234567890123.", "my aadhaar is XXXXXXXX0123."],
    ["2345 6789 0123", "XXXX XXXX 0123"],
    ["2345-6789-0123", "XXXX-XXXX-0123"],
    ["2345  6789\n0123", "XXXX  XXXX\n0123"],
    ["২৩৪৫ ৬৭৮৯ ০১২৩", "XXXX XXXX ০১২৩"],
    ["२३४५६७८९०१२३", "XXXXXXXX०१२३"],
    ["919876543210", "XXXXXXXX3210"],
  ])("masks Aadhaar numbers: %j", (input, expected) => expect(mask(input)).toBe(expected));

  it.each([
    ["4111 1111 1111 1111", "XXXX XXXX XXXX 1111"],
    ["4111111111111111", "XXXXXXXXXXXX1111"],
    ["3782 822463 10005", "XXXX XXXXXX X0005"],
    ["6304 0000 0000 0000 123", "XXXX XXXX XXXX XXX0 123"],
  ])("masks card numbers: %j", (input, expected) => expect(mask(input)).toBe(expected));

  it.each([
    ["PAN ABCPE1234F here", "PAN XXXXXXXXXX here"],
    ["abcpe1234f", "XXXXXXXXXX"],
    ["ABCPE 1234 F", "XXXXXXXXXX"],
    ["ABCPE-1234-F", "XXXXXXXXXX"],
  ])("masks PAN: %j", (input, expected) => expect(mask(input)).toBe(expected));

  it("masks every number in a longer message", () => {
    expect(mask("Aadhaar 2345 6789 0123, card 4111-1111-1111-1111, PAN ABCPE1234F")).toBe(
      "Aadhaar XXXX XXXX 0123, card XXXX-XXXX-XXXX-1111, PAN XXXXXXXXXX",
    );
  });

  it.each([
    "Call me on 9876543210 or 98765 43210",
    "Call me on +919876543210 or +91 98765 43210",
    "I paid ₹10,00,000 on 25-12-2026",
    "since 2024 I have been waiting",
    "SINCE 2024 I HAVE BEEN WAITING",
    "My reference is NM-G-2026-0001",
    "",
  ])("leaves ordinary text alone: %j", (text) => expect(mask(text)).toBe(text));
});
