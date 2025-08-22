import { useState } from "react";
import "primereact/resources/themes/lara-light-cyan/theme.css";
import { AutoComplete } from "primereact/autocomplete";

export default function Forceselection() {
  const [value, setValue] = useState(null);
  const [items, setItems] = useState([]);

  // Sample data
  const fruits = ["Apple", "Banana", "Mango", "Orange", "Pineapple"];

  // ✅ Search method
  const search = (event) => {
    let filtered = fruits.filter((item) =>
      item.toLowerCase().startsWith(event.query.toLowerCase())
    );
    setItems(filtered);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h3>Objects</h3>
      <AutoComplete
        value={value}
        suggestions={items}
        completeMethod={search}
        onChange={(e) => setValue(e.value)}
        forceSelection
        placeholder="Select a fruit"
        dropdown
        style={{ width: "250px" }}
      />
    </div>
  );
}
