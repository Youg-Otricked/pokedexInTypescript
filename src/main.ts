// repl.js actually refers to repl.ts
import { startREPL } from "./repl.js";

async function main() {
  await startREPL(500);
}

main();