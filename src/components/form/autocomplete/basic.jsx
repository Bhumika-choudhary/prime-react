import { useState } from "react";
import "primereact/resources/themes/lara-light-cyan/theme.css";
import { AutoComplete } from "primereact/autocomplete";

export default function Basic() {
  // State for input value
  const [value, setValue] = useState("");

  // State for suggestions
  const [items, setItems] = useState([]);

  // Search function (filters from a static list)
  const search = (event) => {
    const allItems = ["Apple", "Banana", "Mango", "Orange", "Pineapple"];

    // Filter items that start with the query
    let filtered = allItems.filter((item) =>
      item.toLowerCase().startsWith(event.query.toLowerCase())
    );

    // Update suggestions
    setItems(filtered);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h3>Basic</h3>
      <AutoComplete
        value={value}
        suggestions={items}
        completeMethod={search}
        onChange={(e) => setValue(e.value)}
        placeholder="Search a fruit"
        style={{ width: "250px" }}
      />
    </div>
  );
}

