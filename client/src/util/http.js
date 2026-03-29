const BASE_URL = "http://localhost:8000/api";

// Get Task
export const getTasks = async () => {
  const res = await fetch(`${BASE_URL}/tasks`);
  if (!res.ok) throw new Error("Failed to fetch tasks");
  return res.json();
};

// Create New Task
export const createTask = async (task) => {
  const res = await fetch(`${BASE_URL}/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(task),
  });

  if (!res.ok) throw new Error("Failed to create task");
  return res.json();
};

// Update Status of Task
export const updateTaskStatus = async ({ id, status }) => {
  const res = await fetch(`${BASE_URL}/tasks/${id}/status`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ status }),
  });

  if (!res.ok) throw new Error("Failed to update status");
  return res.json();
};

// Get Feed Activities
export const getActivities = async () => {
  const res = await fetch(`${BASE_URL}/tasks/activity`);
  if (!res.ok) throw new Error("Failed to fetch activities");
  return res.json();
};
