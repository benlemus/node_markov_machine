import fs from "fs/promises";
import axios from "axios";
import { MarkovMachine } from "./markov.js";

/** Command-line tool to generate Markov text. */
const argvs = process.argv.slice(2);

async function readFile(file) {
  try {
    const data = await fs.readFile(file, "utf8");
    return data;
  } catch (e) {
    console.error(`Error trying to read file: ${e.message}`);
    process.exit(1);
  }
}

async function getURLData(url) {
  try {
    const res = await axios.get(url);
    return res.data;
  } catch (e) {
    console.error(`Error getting ${url}: ${e.message}`);
    process.exit(1);
  }
}

let data;

if (argvs[0] === "file") {
  data = await readFile(argvs[1]);
} else if (argvs[0] === "url") {
  data = await getURLData(argvs[1]);
} else {
  console.error("Error getting argvs");
  process.exit(1);
}

const mm = new MarkovMachine(data);
console.log(mm.makeText());
