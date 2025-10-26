/** Textual markov chain generator */
export class MarkovMachine {
  /** build markov machine; read in text. */
  constructor(text) {
    let words = text.split(/[ \r\n]+/);
    this.words = words.filter((c) => c !== "");
    this.markovObj = {};
    this.keys;
    this.makeChains();
  }

  /** set markov chains:
   *
   *  for text of "the cat in the hat", chains will be
   *  {"the": ["cat", "hat"], "cat": ["in"], "in": ["the"], "hat": [null]} */
  makeChains() {
    for (let i = 0; i < this.words.length - 1; i++) {
      let secondWord = this.words[i + 1];
      if (!secondWord) secondWord = null;

      let word = `${this.words[i]} ${secondWord}`;

      if (!this.markovObj[word]) this.markovObj[word] = [];

      let nextWord = this.words[i + 2];
      if (!nextWord) nextWord = null;

      this.markovObj[word].push(nextWord);
      this.keys = Object.keys(this.markovObj);
    }
  }

  makeText(numWords = 100) {
    const sentence = [];
    let curWord = this.getFirstWord();

    while (sentence.length < numWords) {
      sentence.push(curWord);
      let words = this.markovObj[curWord] || [];

      if (words.length === 0) {
        curWord = this.getFirstWord();
        continue;
      }

      const randIdx = Math.floor(Math.random() * words.length);
      curWord = words[randIdx];

      if (sentence.length === numWords - 1) {
        sentence.push(curWord + ".");
        break;
      }
    }

    return sentence.join(" ");
  }

  getFirstWord() {
    let word = this.keys[Math.floor(Math.random() * this.keys.length)];
    let x = 0;

    while (word && word[0] != word[0].toUpperCase() && x < 10) {
      word = this.keys[Math.floor(Math.random() * this.keys.length)];
      x++;
    }

    word ? word : null;
    return word;
  }
}
