import React from "react";

// const initialItems = [
//   { id: 1, description: "Passports", quantity: 2, packed: false },
//   { id: 2, description: "Socks", quantity: 12, packed: true },
//   { id: 3, description: "Socks", quantity: 12, packed: false },
// { id: 4, description: "Charger", quantity: 1, packed: false },
// ];

function PackingList({ item, onDeleteItem, onToggleItem, onClearList }) {
  const [SortBy, setSortBy] = React.useState("input");
  let sortedItems;

  if (SortBy === "input") sortedItems = item;
  if (SortBy === "description")
    sortedItems = item
      .slice()
      .sort((a, b) => a.description.localeCompare(b.description));
  if (SortBy === "packed")
    sortedItems = item
      .slice()
      .sort((a, b) => Number(a.packed) - Number(b.packed));
  return (
    <div className="list">
      <ul>
        {sortedItems.map((item) => (
          <Item
            item={item}
            key={item.id}
            onDeleteItem1={onDeleteItem}
            onToggleItem1={onToggleItem}
            onClearList1={onClearList}
          />
        ))}
      </ul>
      <div className="action">
        <select value={SortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="input">Sort by Input Order</option>
          <option value="description">Sort by description</option>
          <option value="packed">Sort by packed Item</option>
        </select>
        <button onClick={onClearList}>Clear List</button>
      </div>
    </div>
  );
}

function Item({ item, onDeleteItem1, onToggleItem1 }) {
  return (
    <li>
      <input
        type="checkbox"
        checked={item.packed} // Shows checked if item.packed is true
        onChange={() => onToggleItem1(item.id)} // Calls toggle function when clicked
      />
      <span style={item.packed ? { textDecoration: "line-through" } : {}}>
        {item.quantity} {item.description}
      </span>
      <button onClick={() => onDeleteItem1(item.id)}>❌</button>
    </li>
  );
}

export default PackingList;
