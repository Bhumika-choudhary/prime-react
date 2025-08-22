import { useState } from "react";
import "primereact/resources/themes/lara-light-cyan/theme.css";
import { AutoComplete } from "primereact/autocomplete";

export default function Virtualscroll() {
  const items = Array.from({ length: 1000 }, (_, i) => ({
    label: `Item ${i + 1}`,
    value: `Item ${i + 1}`,
  }));

  const [selectedItem, setSelectedItem] = useState(null);
  const [filteredItems, setFilteredItems] = useState([]);

  const searchItems = (event) => {
    const query = event.query.toLowerCase();
    let filtered = items.filter((item) =>
      item.label.toLowerCase().includes(query)
    );
    setFilteredItems(filtered);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h3>Virtul scroll</h3>
      <AutoComplete
        value={selectedItem}
        suggestions={filteredItems}
        completeMethod={searchItems}
        virtualScrollerOptions={{ itemSize: 38 }}
        field="label"
        dropdown
        onChange={(e) => setSelectedItem(e.value)}
        placeholder="Search items..."
        style={{ width: "250px" }}
      />
    </div>
  );
}
