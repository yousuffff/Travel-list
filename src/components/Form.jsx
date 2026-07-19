import { useState } from "react";

function Form({ handleAddItem }) {
  const [item, setItem] = useState("");
  const [quantity, setQuantity] = useState(1);
  function handleSubmit(e) {
    e.preventDefault();

    if (!item) return null;
    console.log(item, quantity);
    console.log(e);

    const newItem = {
      description: item,
      quantity: quantity,
      packed: false,
      id: Date.now(),
    };

    handleAddItem(newItem);
    console.log(newItem);
    setItem("");
    setQuantity(1);
  }
  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>What do you need for you trip?</h3>
      <select
        value={quantity}
        onChange={(e) => setQuantity(Number(e.target.value))}
      >
        {Array.from({ length: 20 }, (_, i) => i + 1).map((i) => (
          <option value={i} key={i}>
            {i}
          </option>
        ))}
      </select>
      <input
        type="text"
        placeholder="Item..."
        value={item}
        onChange={(e) => setItem(e.target.value)}
      />
      <button>Add</button>
    </form>
  );
}
export default Form;
