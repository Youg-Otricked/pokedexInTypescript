import { cleanInput } from "./repl";
import { describe, expect, test } from "vitest";
describe.each([
  {
    input: "  hello  world  ",
    expected: ["hello", "world"],
  },
  {
    input: " i hate stupid people              this is more text",
    expected: ["i", "hate", "stupid", "people", "this", "is", "more", "text"]
  },
  {
    input: "why wouldn't this work",
    expected: ["why", "wouldn't", "this", "work"]
  },
  {
    input: " ",
    expected: [],
  },
  {
    input: "",
    expected: []
  },
  {
    input: "HEllOWorlD DOIODI",
    expected: ["helloworld", "doiodi"]
  }
  // TODO: more test cases here
])("cleanInput($input)", ({ input, expected }) => {
  test(`Expected: ${expected}`, () => {
    // TODO: call cleanInput with the input here
    let actual: string[] = cleanInput(input); 
    // The `expect` and `toHaveLength` functions are from vitest
    // they will fail the test if the condition is not met
    expect(actual).toHaveLength(expected.length);
    for (const i in expected) {
      // likewise, the `toBe` function will fail the test if the values are not equal
      expect(actual[i]).toBe(expected[i]);
    }
  });
});