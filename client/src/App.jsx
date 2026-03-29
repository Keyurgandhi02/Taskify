import { useQuery } from "@tanstack/react-query";
import { getTasks } from "./util/http";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import ActivityFeed from "./components/ActivityFeed";

function App() {
  // Tank Stack Queryy For Task Fetching
  const { data: tasks = [], isLoading } = useQuery({
    queryKey: ["tasks"],
    queryFn: getTasks,
  });

  if (isLoading) return <p className="text-center">Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">Task Manager</h1>
      <TaskForm />
      <div className="grid md:grid-cols-3 gap-6 mt-6">
        <div className="md:col-span-2">
          <TaskList tasks={tasks} />
        </div>
        <ActivityFeed />
      </div>
    </div>
  );
}

export default App;
