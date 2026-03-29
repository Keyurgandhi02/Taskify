import { useQuery } from "@tanstack/react-query";
import { getActivities } from "../util/http";

function ActivityFeed() {
  // Tank Stack Query For Live Updates
  const { data: activities = [] } = useQuery({
    queryKey: ["activities"],
    queryFn: getActivities,
    refetchInterval: 5000,
  });

  return (
    <div className="bg-white p-4 rounded  h-125 overflow-y-auto">
      <h2 className="font-bold mb-3">Task Activity Feed</h2>
      {activities.map((item) => (
        <div key={item._id} className="border-b pb-2 mb-2 text-sm">
          <p>
            <b>{item.taskId?.title}</b> {item.action === "created" && "created"}
            {item.action === "status_changed" && (
              <>
                changed from <b>{item.oldStatus}</b> to <b>{item.newStatus}</b>
              </>
            )}
          </p>
          <p className="text-xs text-gray-500">
            {new Date(item.createdAt).toLocaleString()}
          </p>
        </div>
      ))}
    </div>
  );
}

export default ActivityFeed;
