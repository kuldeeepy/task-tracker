import fs from "fs/promises";
import readLine from "readline/promises";
import * as util from "./common/util.js";

const rl = readLine.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function runApp() {
  while (true) {
    const userInput = await rl.question("> ");

    // stop if user says exit
    if (userInput.toLowerCase() === "exit") break;

    // clean the input
    const request = util.processInput(userInput);

    const value = request[0];

    // take appropriate action
    switch (true) {
      case value === "add":
        util.addTask(request, fs);
        break;
      case value === "update":
        util.updateTask(request, fs);
        break;
      case value?.includes("mark-") && request.length > 1:
        util.updateTaskStatus(request, fs);
      case value === "delete":
        util.deleteTask(request, fs);
        break;

      default:
        console.log("Incorrect command!");
    }
  }
}

(async () => {
  await runApp();
  rl.close();
})();
