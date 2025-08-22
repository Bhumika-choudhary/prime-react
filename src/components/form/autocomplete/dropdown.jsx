import { useState } from "react";
import "primereact/resources/themes/lara-light-cyan/theme.css";
import { AutoComplete } from "primereact/autocomplete";

export default function Dropdown() {
  // State for input value
  const [value, setValue] = useState("");

  // State for suggestions
  const [items, setItems] = useState([]);

  // Search function (filters from a list)
  const search = (event) => {
    const allItems = ["Apple", "Banana", "Mango", "Orange", "Pineapple"];

    let filtered = allItems.filter((item) =>
      item.toLowerCase().startsWith(event.query.toLowerCase())
    );

    setItems(filtered);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h3>Dropdown</h3>
      <AutoComplete
        value={value}
        suggestions={items}
        completeMethod={search}
        onChange={(e) => setValue(e.value)}
        dropdown
        placeholder="Choose a fruit"
        style={{ width: "250px" }}
      />
    </div>
  );
}

