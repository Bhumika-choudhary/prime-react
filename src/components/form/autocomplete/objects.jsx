import { useState } from "react";
import "primereact/resources/themes/lara-light-cyan/theme.css";
import { AutoComplete } from "primereact/autocomplete";

export default function Objects() {
  // ✅ State for selected object
  const [selectedCountry, setSelectedCountry] = useState(null);

  // ✅ State for filtered suggestions
  const [filteredCountries, setFilteredCountries] = useState([]);

  // ✅ Static list of objects
  const countries = [
    { name: "USA" },
    { name: "India" },
    { name: "Germany" },
    { name: "France" },
    { name: "Brazil" },
    { name: "US" },
  ];

  // ✅ Search function
  const search = (event) => {
    let filtered = countries.filter((country) =>
      country.name.toLowerCase().startsWith(event.query.toLowerCase())
    );
    setFilteredCountries(filtered);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h3>Select a country</h3>
      <AutoComplete
        field="name"
        value={selectedCountry}
        suggestions={filteredCountries}
        completeMethod={search}
        onChange={(e) => setSelectedCountry(e.value)}
        placeholder="Select a country"
        style={{ width: "250px" }}
      />
    </div>
  );
}
