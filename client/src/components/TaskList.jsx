import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateTaskStatus } from "../util/http";
import Tags from "./Tags";

function TaskList({ tasks }) {
  const queryClient = useQueryClient();

  // Update or Mutate Data into Database
  const mutation = useMutation({
    mutationFn: updateTaskStatus,
    onSuccess: () => {
      queryClient.invalidateQueries(["tasks"]);
      queryClient.invalidateQueries(["activities"]);
    },
  });

  return (
    <div className="grid gap-4">
      {tasks.map((task) => (
        <div key={task._id} className="bg-white p-4 rounded">
          <h2 className="font-bold">{task.title}</h2>
          <p className="text-sm text-gray-600">{task.description}</p>

          <select
            className="border p-1 mt-2"
            value={task.status}
            onChange={(e) =>
              mutation.mutate({
                id: task._id,
                status: e.target.value,
              })
            }
          >
            <option value="todo">Todo</option>
            <option value="inprogress">In Progress</option>
            <option value="done">Done</option>
          </select>

          <div className="flex gap-2 mt-2 flex-wrap">
            {task.tags.map((tag, i) => (
              <Tags id={i} tag={tag} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskList;
