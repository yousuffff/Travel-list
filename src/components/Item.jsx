function Item({ item, handleDelete, onToggle }) {
  return (
    <li>
      <input
        type="checkbox"
        value={item.packed}
        onClick={() => onToggle(item.id)}
      />
      <span style={item.packed ? { textDecoration: "line-through" } : {}}>
        {item.quantity} {item.description}
      </span>
      <button
        onClick={() => handleDelete(item.id)}
        style={{ cursor: "pointer" }}
      >
        &times;
      </button>
    </li>
  );
}

export default Item;
