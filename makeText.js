import fs from "fs/promises";
import axios from "axios";
import { MarkovMachine } from "./markov.js";
import { stripHtml } from "string-strip-html";

/** Command-line tool to generate Markov text. */
const argvs = process.argv.slice(2);

async function readFile(file) {
  try {
    const data = await fs.readFile(file, "utf8");
    return data;
  } catch (e) {
    console.error(`Error trying to read file: ${e.message}`);
    return null;
  }
}

async function appendFile(filePath, text) {
  try {
    await fs.appendFile(filePath, text);
  } catch (e) {
    console.error(`Error trying to read file: ${e.message}`);
    return null;
  }
}

// function clearFile(filePath) {
//   fs.writeFile(filePath, "", (err) => {
//     if (err) {
//       console.error(`Error clearing the file: ${err}`);
//     } else {
//       console.log(`File '${filePath}' cleared.`);
//     }
//   });
// }

async function getURLData(url) {
  try {
    const res = await axios.get(url);
    return res.data;
  } catch (e) {
    console.error(`Error getting ${url}: ${e.message}`);
    return null;
  }
}

async function processData(argvs) {
  let data;
  if (argvs[0] === "file") {
    const filePath = "combinedText.txt";
    await fs.writeFile(filePath, "");

    for (const argv of argvs.slice(1)) {
      const text = await readFile(argv);
      await appendFile(filePath, text);
    }
    data = await readFile(filePath);
  } else if (argvs[0] === "url") {
    const filePath = "combinedText.txt";
    await fs.writeFile(filePath, "");

    for (const argv of argvs.slice(1)) {
      const text = await getURLData(argvs[1]);
      await appendFile(filePath, text);
    }
    data = await readFile(filePath);
    // data = await getURLData(argvs[1]);
  } else {
    console.error("Error getting argvs");
    process.exit(1);
  }

  if (data) {
    console.log("Making Text...");
    const mm = new MarkovMachine(data);
    const text = mm.makeText();
    const strippedText = stripHtml(text).result;

    console.log(strippedText);
  } else {
    console.log("Error making Markov Machine/ making text");
    process.exit(1);
  }
}

processData(argvs);
