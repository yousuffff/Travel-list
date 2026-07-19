import { useState } from "react";
import Logo from "./components/Logo";
import Form from "./components/Form";
import PackingList from "./components/PackingList";
import Stats from "./components/Stats";

function App() {
  const [items, setItems] = useState([]);

  function handleAddItem(item) {
    setItems((items) => [...items, item]);
  }
  function handleDelete(itemId) {
    setItems(items.filter((item) => item.id !== itemId));
  }

  function handleTogglePacked(itemId) {
    setItems((items) =>
      items.map((item) =>
        item.id === itemId ? { ...item, packed: !item.packed } : item,
      ),
    );
  }
  function handleList() {
    setItems([]);
  }
  console.log(items);
  return (
    <div className="app">
      <Logo />
      <Form handleAddItem={handleAddItem} />
      <PackingList
        items={items}
        handleDelete={handleDelete}
        onToggle={handleTogglePacked}
        handleList={handleList}
      />
      <Stats items={items} />
    </div>
  );
}
export default App;
