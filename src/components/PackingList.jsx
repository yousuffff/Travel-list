import { useState } from "react";
import Item from "./Item";

function PackingList({ items, handleDelete, onToggle, handleList }) {
  const [sortBy, setSortBy] = useState("input");

  let sortList;

  if (sortBy === "input") sortList = items;
  if (sortBy === "description")
    sortList = items
      .slice()
      .sort((a, b) => a.description.localeCompare(b.description));

  if (sortBy === "packed")
    sortList = items
      .slice()
      .sort((a, b) => Number(a.packed) - Number(b.packed));

  return (
    <div className="list">
      <ul>
        {sortList.map((item) => (
          <Item
            item={item}
            key={item.id}
            handleDelete={handleDelete}
            onToggle={onToggle}
          />
        ))}
      </ul>
      <div className="actions">
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="input">Sort By Add</option>
          <option value="description">Sort By Description</option>
          <option value="packed">Sort By Status</option>
        </select>
        <button onClick={handleList}>Reset</button>
      </div>
    </div>
  );
}
export default PackingList;
