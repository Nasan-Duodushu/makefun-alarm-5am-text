// The alarm texts like an ex: lowercase, wounded, and exactly on time.
import { mkdir, writeFile } from "node:fs/promises";

const beats: string[] = [
  "hey. it's me.",
  "the 5 a.m. alarm you set while full of hope last night.",
  "we need to talk about last-night you.",
];
const text = beats.join(" ");

if (!text.endsWith(".")) throw new Error("the text must end with a period");
if (text.length > 140) throw new Error(`text is ${text.length} chars, cap is 140`);

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(dir, { recursive: true });
await writeFile(`${dir}/entry.txt`, text + "\n", "utf8");
console.log(`alarm text ready: ${text.length} chars`);
