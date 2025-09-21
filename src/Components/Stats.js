import React from "react";

function Stats({ item }) {
  if (!item.length)
    return (
      <p className="stats">
        <em>Start Adding some items in your list</em>
      </p>
    );

  const numItems = item.length;
  const numPacked = item.filter((item) => item.packed).length;
  const percentage = Math.round((numPacked / numItems) * 100);
  return (
    <div>
      <footer className="stats">
        {numItems === 0
          ? "Start adding some items to your packing list 🚀"
          : percentage === 100
          ? "You are Ready to go! 🛫"
          : `💼 You have ${numItems} items on your packing list, and you already packed ${numPacked} (${percentage}%) 🛫`}
      </footer>
    </div>
  );
}

export default Stats;
