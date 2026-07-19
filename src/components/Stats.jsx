function Stats({ items }) {
  if (!items.length)
    return (
      <footer className="stats">
        Start adding some items to your packing list.
      </footer>
    );

  const numItem = items.length;
  const packedItem = items.filter((item) => item.packed).length;
  const percentage = Math.round((packedItem / numItem) * 100);
  console.log(numItem, packedItem);
  return (
    <footer className="stats">
      <em>
        {percentage === 100
          ? "Everything is packed. Lets start the Journey✈️!!!!"
          : `You have ${numItem} items on your list, and you already packed${" "}
        ${packedItem} (${percentage}%)`}
      </em>
    </footer>
  );
}
export default Stats;
