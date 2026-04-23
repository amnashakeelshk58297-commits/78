"use client";

import { useState } from "react";

export default function Home() {
  const [item, setItem] = useState("");
  const [price, setPrice] = useState("");
  const [items, setItems] = useState<
    { item: string; price: number }[]
  >([]);

  const addItem = () => {
    if (!item || !price) return;

    setItems([...items, { item, price: Number(price) }]);
    setItem("");
    setPrice("");
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const total = items.reduce((sum, i) => sum + i.price, 0);

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>🧾 Bill Calculator</h1>

      <input
        placeholder="Item name"
        value={item}
        onChange={(e) => setItem(e.target.value)}
        style={{ padding: "10px", marginRight: "10px" }}
      />

      <input
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        style={{ padding: "10px", marginRight: "10px" }}
      />

      <button onClick={addItem} style={{ padding: "10px" }}>
        Add Item
      </button>

      <div style={{ marginTop: "20px" }}>
        {items.length === 0 && <p>No items added</p>}

        {items.map((i, index) => (
          <div
            key={index}
            style={{
              border: "1px solid gray",
              padding: "10px",
              marginTop: "10px",
            }}
          >
            <p>📦 {i.item}</p>
            <p>💰 Rs {i.price}</p>

            <button onClick={() => removeItem(index)}>
              ❌ Remove
            </button>
          </div>
        ))}
      </div>

      <h2 style={{ marginTop: "20px" }}>
        Total Bill: Rs {total}
      </h2>
    </div>
  );
}