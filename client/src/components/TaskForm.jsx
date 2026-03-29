import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createTask } from "../util/http";
import Input from "./Input";
import Button from "./Button";
import TextArea from "./TextArea";

function TaskForm() {
  const queryClient = useQueryClient();

  const [task, setTask] = useState({
    title: "",
    description: "",
    status: "todo",
    tags: [],
  });

  const [tagInput, setTagInput] = useState("");

  // Update or Mutate Data into Database
  const mutation = useMutation({
    mutationFn: createTask,
    onSuccess: () => {
      queryClient.invalidateQueries(["tasks"]);
      queryClient.invalidateQueries(["activities"]);
    },
  });

  // Create New Tag For Task
  const addTag = () => {
    if (!tagInput.trim()) return;

    setTask({
      ...task,
      tags: [...task.tags, tagInput],
    });

    setTagInput("");
  };

  // Handling Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    mutation.mutate(task);

    setTask({
      title: "",
      description: "",
      status: "todo",
      tags: [],
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded ">
      <Input
        className="border p-2 w-full mb-2"
        placeholder="Title"
        value={task.title}
        onChange={(e) => setTask({ ...task, title: e.target.value })}
      />

      <TextArea
        className="border p-2 w-full mb-2"
        placeholder="Description"
        value={task.description}
        onChange={(e) => setTask({ ...task, description: e.target.value })}
      />

      <select
        className="border p-2 w-full mb-2"
        value={task.status}
        onChange={(e) => setTask({ ...task, status: e.target.value })}
      >
        <option value="todo">Todo</option>
        <option value="inprogress">In Progress</option>
        <option value="done">Done</option>
      </select>

      <div className="flex gap-2 mb-2">
        <Input
          className="border p-2 flex-1"
          placeholder="Add tag"
          value={tagInput}
          onChange={(e) => setTagInput(e.target.value)}
        />
        <Button
          type="button"
          onClick={addTag}
          className="bg-green-500 text-white px-3 rounded"
        >
          Add
        </Button>
      </div>

      <div className="flex flex-wrap gap-2 mb-2">
        {task.tags.map((tag, i) => (
          <Tags id={i} tag={tag} />
        ))}
      </div>

      <Button className="bg-red-500 text-white px-4 py-2 rounded">
        Create Task
      </Button>
    </form>
  );
}

export default TaskForm;
