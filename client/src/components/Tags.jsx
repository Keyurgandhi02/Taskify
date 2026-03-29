import React from "react";

function Tags({ id, tag }) {
  return (
    <span key={id} className="bg-gray-200 px-2 py-1 rounded">
      #{tag}
    </span>
  );
}

export default Tags;
