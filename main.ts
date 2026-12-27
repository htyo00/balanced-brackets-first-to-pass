// Balanced brackets checker: one true/false line per input line.
// Only ( ) [ ] { } count; every other byte is ignored. Lines end at LF only.
const { readdirSync, readFileSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inputDir).find((n) => n.endsWith(".in")) || "";
const data = readFileSync(join(inputDir, name));

const answers: string[] = [];
const stack: number[] = [];
let balanced = true;
let sawByte = false;

for (let i = 0; i < data.length; i++) {
  const b = data[i];
  if (b === 10) {
    answers.push(balanced && stack.length === 0 ? "true\n" : "false\n");
    stack.length = 0;
    balanced = true;
    sawByte = false;
  } else {
    sawByte = true;
    if (b === 40) stack.push(41);
    else if (b === 91) stack.push(93);
    else if (b === 123) stack.push(125);
    else if (b === 41 || b === 93 || b === 125) {
      if (stack.pop() !== b) balanced = false;
    }
  }
}
if (sawByte) {
  answers.push(balanced && stack.length === 0 ? "true\n" : "false\n");
}

writeFileSync(join(outputDir, name.replace(/\.in$/, ".out")), answers.join(""));
