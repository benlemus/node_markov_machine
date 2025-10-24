/** Textual markov chain generator */
export class MarkovMachine {
  /** build markov machine; read in text. */
  constructor(text) {
    let words = text.split(/[ \r\n]+/);
    this.words = words.filter((c) => c !== "");
    this.markovObj = {};
    this.makeChains();
  }

  /** set markov chains:
   *
   *  for text of "the cat in the hat", chains will be
   *  {"the": ["cat", "hat"], "cat": ["in"], "in": ["the"], "hat": [null]} */
  makeChains() {
    for (let i = 0; i < this.words.length; i++) {
      let word = this.words[i];

      if (!this.markovObj[word]) this.markovObj[word] = [];

      let nextWord = this.words[i + 1];
      if (!nextWord) nextWord = null;

      this.markovObj[word].push(nextWord);
    }
  }

  makeText(numWords = 100) {
    // TODO
    const sentence = [];
    let curWord = this.words[Math.floor(Math.random() * this.words.length)];

    while (numWords > sentence.length) {
      const words = this.markovObj[curWord];

      if (!words) words = this.markovObj[this.markovObj.indexOf(curWord + 1)];

      const randomIdx = Math.floor(Math.random() * words.length);

      let nextWord = words[randomIdx];

      if (nextWord == null) nextWord = this.words[randomIdx + 1];

      sentence.push(curWord);
      curWord = nextWord;
    }

    return sentence.join(" ");
  }
}
