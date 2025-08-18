import { createInterface } from "readline";
import { getCommands } from "./commands.js";

export function cleanInput(input: string): string[] {
  if (input.length === 0) {
    return [];
  }

  return input.trim().toLowerCase().split(/\s+/);
}

export function startREPL() {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });

  rl.prompt();

  rl.on("line", (line) => {
    const tokens = cleanInput(line);

    if (tokens.length === 0) {
      rl.prompt();
      return;
    }

    const commandName = tokens[0];
    const commands = getCommands();
    const command = commands[commandName];
    if (!command) {
      console.log(`Unknown command`);
      rl.prompt();
      return;
    }

    try {
      command.callback(commands);
    } catch (e) {
      console.log(e);
    }

    rl.prompt();
  });
}
