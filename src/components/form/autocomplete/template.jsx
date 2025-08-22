import { useState } from "react";
import "primereact/resources/themes/lara-light-cyan/theme.css";
import { AutoComplete } from "primereact/autocomplete";

export default function Group() {
  const [selectedCity, setSelectedCity] = useState(null);
  const [filteredCities, setFilteredCities] = useState([]);

  // ✅ Grouped cities data
  const groupedCities = [
    {
      label: "Germany",
      items: [
        { label: "Berlin" },
        { label: "Frankfurt" },
        { label: "Hamburg" },
        { label: "Munich" },
      ],
    },
    {
      label: "USA",
      items: [
        { label: "Chicago" },
        { label: "Los Angeles" },
        { label: "New York" },
        { label: "San Francisco" },
      ],
    },
    {
      label: "Japan",
      items: [
        { label: "Kyoto" },
        { label: "Osaka" },
        { label: "Tokyo" },
      ],
    },
  ];

  // ✅ Search method
  const search = (event) => {
    let query = event.query.toLowerCase();

    // filter each group
    let filteredGroups = groupedCities.map((group) => {
      let filteredItems = group.items.filter((item) =>
        item.label.toLowerCase().startsWith(query)
      );
      return { ...group, items: filteredItems };
    });

    // remove groups with no matches
    filteredGroups = filteredGroups.filter((group) => group.items.length > 0);

    setFilteredCities(filteredGroups);
  };

  // ✅ Group template
  const groupedItemTemplate = (group) => {
    return (
      <div style={{ fontWeight: "bold", padding: "4px 8px" }}>
        <i className="pi pi-map-marker mr-2"></i>
        {group.label}
      </div>
    );
  };

  return (
    <div style={{ padding:"20px" }}>
      <h3>Template</h3>
      <AutoComplete
        value={selectedCity}
        onChange={(e) => setSelectedCity(e.value)}
        suggestions={filteredCities}
        completeMethod={search}
        field="label"
        optionGroupLabel="label"
        optionGroupChildren="items"
        optionGroupTemplate={groupedItemTemplate}
        placeholder="Hint: type 'a'"
        style={{ width: "300px" }}
      />
    </div>
  );
}
