## CLI based task-tracker

```
Goal: User can create / update / delete and list tasks via cli.
```

#### Operations:

- Create: Create new task.
- Update: Update existing task's status, or task itself.
- Delete: Delete a task by ID
- List: List all the tasks, tasks by status.

#### Task Schema:

```
id: A Unique ID for each task
title: The task itself
status: Status of the task
createdAt: Timestamp of task createdAt
updatedAt: Timestamp of when task was last updated
```

```
NOTE: A JSON file to be used to store the tasks.
```

#### Implementation

- Read input via CLI.
- Perform conditional execution according to user input.
- Create new file if input is 'add' (if no file exist)
- Store second param as task in JSON file.
- Try to read the tasks (the JSON file)
- Try to add another task in file, without overriding existing values.
- Find a task by ID and return
- Update a task by ID (status / title)
- Delete a task by ID
