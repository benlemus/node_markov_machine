import { MarkovMachine } from "./markov.js";

describe("markovMachineClass", () => {
  let text;
  let mm;

  beforeAll(() => {
    text = "the cat in the hat";
    mm = new MarkovMachine(text);
  });

  test("should split text into words and make markov chains", () => {
    expect(mm.words).toEqual(["the", "cat", "in", "the", "hat"]);
    expect(mm.markovObj).toEqual({
      "the cat": ["in"],
      "cat in": ["the"],
      "in the": ["hat"],
      "the hat": [null],
    });
  });

  test("should take random words and create a sentence", () => {
    let markov = mm.makeText(3);
    expect(markov.split(" ").length).toBeLessThanOrEqual(6);
    expect(["the", "cat", "in", "hat"]).toContain(markov.split(" ")[0]);
  });

  test("should handle empty input", () => {
    const emptyMarkov = new MarkovMachine("");
    expect(emptyMarkov.words).toEqual([]);
    expect(emptyMarkov.markovObj).toEqual({});
  });
});
