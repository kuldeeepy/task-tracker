import { Task } from "./types.js";

export const processInput = (text: string | number): string[] => {
  const input = text.toString().trim().toLowerCase();

  const matches = input.match(/"([^"]+)"|[^\s]+/g);

  if (!matches) return [];

  return matches.map((arg) => arg.replace(/^"|"$/g, ""));
};

export const addTask = async (input: string[], fs: any): Promise<void> => {
  // create task object
  const task: Task = {
    id: Math.floor(1000 + Math.random() * 9000),
    title: input[1] as string,
    status: "todo",
    createdAt: new Date().toISOString(),
    updatedAt: null,
  };

  // create tasks.json file
  processTaskToFile(task, fs);
};

export const updateTask = async (input: string[], fs: any): Promise<void> => {
  const taskId = Number(input[1]);
  const newValue = input[2];

  let data;
  try {
    data = await fs.readFile("tasks.json", "utf-8");
  } catch (error) {
    console.log("Something broke:", error);
  }

  let formatted = JSON.parse(data);
  if (data) {
    const task = formatted?.tasks.find((t: Task) => t.id === taskId);
    task.title = newValue;
    task.updatedAt = new Date().toISOString();
  }

  await fs.writeFile("tasks.json", JSON.stringify(formatted, null, 2));
};

export const deleteTask = async (input: string[], fs: any): Promise<void> => {
  const taskId = Number(input[1]);

  let data;
  try {
    data = await fs.readFile("tasks.json", "utf-8");
  } catch (error) {
    console.log("Something broke:", error);
  }

  let parsedData = JSON.parse(data);

  parsedData.tasks = parsedData.tasks.filter((t: Task) => t.id !== taskId);

  await fs.writeFile("tasks.json", JSON.stringify(parsedData, null, 2));
};

export const updateTaskStatus = async (
  input: string[],
  fs: any,
): Promise<void> => {
  const newStatus = input[0];
  const taskId = Number(input[1]);

  let data;
  try {
    data = await fs.readFile("tasks.json", "utf-8");
  } catch (error) {
    console.log("Something broke", error);
  }

  let parsedData;
  try {
    parsedData = JSON.parse(data);
  } catch (error) {
    console.log("Invalid JSON in tasks.json", error);
    return;
  }

  if (parsedData) {
    const taskToUpdate = parsedData.tasks.find((t: Task) => t.id === taskId);
    taskToUpdate.status = newStatus;
    taskToUpdate.updatedAt = new Date().toISOString();
  }

  await fs.writeFile("tasks.json", JSON.stringify(parsedData, null, 2));
};

export const processTaskToFile = async (
  entry: Task,
  fs: any,
): Promise<void> => {
  // read file (if already exist)
  let data;
  try {
    data = await fs.readFile("tasks.json", "utf-8");
  } catch (error) {
    data = JSON.stringify({ tasks: [] });
  }

  //   parse
  const json = JSON.parse(data);

  // push new task
  json.tasks.push(entry);

  // write back
  await fs.writeFile("tasks.json", JSON.stringify(json, null, 2));
};
