import { type State } from "./state.js";

export function cleanInput(input: string): string[] {
  if (input.length === 0) {
    return [];
  }

  return input.trim().toLowerCase().split(/\s+/);
}

export function startREPL(state: State) {
  state.rl.prompt();

  state.rl.on("line", (line) => {
    const tokens = cleanInput(line);

    if (tokens.length === 0) {
      state.rl.prompt();
      return;
    }

    const commandName = tokens[0];
    const command = state.commands[commandName];
    if (!command) {
      console.log(`Unknown command`);
      state.rl.prompt();
      return;
    }

    try {
      command.callback(state);
    } catch (e) {
      console.log(e);
    }

    state.rl.prompt();
  });
}
