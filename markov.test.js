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
      the: ["cat", "hat"],
      cat: ["in"],
      in: ["the"],
      hat: [null],
    });
  });

  test("should take random words and create a sentence", () => {
    expect(mm.makeText(3).split(" ").length).toEqual(3);
    expect(mm.makeText(10)).toContain("cat");
    expect(mm.makeText(10)).toContain("hat");
  });
});
