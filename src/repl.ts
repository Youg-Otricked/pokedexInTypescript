import { State, initState } from "./state.js";
export async function startREPL(interval: number) {
  let state: State = initState(interval);

  state.readline.prompt();

  state.readline.on("line", async (input: string) => {
    const words = cleanInput(input);
    if (words.length === 0) {
      state.readline.prompt();
      return;
    }
    const commandName = words[0];

    const command = state.commands[commandName];
    if (command) {
      await command.callback(state, ...words.slice(1));
    } else {
      console.log("Unknown command");
    }
    state.readline.prompt();
  });
}
export function cleanInput(input: string): string[] {
  const result = input.trim().toLowerCase().split(/\s+/);
  return result[0] === "" ? [] : result;
}