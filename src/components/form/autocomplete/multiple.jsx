import { useState } from "react";
import "primereact/resources/themes/lara-light-cyan/theme.css";
import { AutoComplete } from "primereact/autocomplete";

export default function Multiple() {
  const [selectedCountries, setSelectedCountries] = useState([]);
  const [filteredCountries, setFilteredCountries] = useState([]);

  // ✅ Sample country list
  const countries = [
    { name: "India" },
    { name: "United States" },
    { name: "Canada" },
    { name: "Australia" },
    { name: "Germany" },
    { name: "France" },
    { name: "Japan" },
    { name: "Barbados" },
    { name: "Dominica" },
    { name: "Egypt" },
    { name: "Holy See" },
    { name: "Korea" },
    { name: "Lithuania" },
    { name: "Mongolia" },
    { name: "Norway" },
    { name: "Oman" },
    { name: "Poland" },
    { name: "Qatar" },
    { name: "Russia" },
    { name: "Saudi Arabia" },
    { name: "Turkey" },
    { name: "United Kingdom, The" },
    { name: "Württemberg" },
    { name: "Yemen" },
    { name: "Zambia" },
    { name: "Vanuatu" }
  ];

  // ✅ Search method
  const search = (event) => {
    let query = event.query.toLowerCase();
    let filtered = countries.filter((country) =>
      country.name.toLowerCase().startsWith(query)
    );
    setFilteredCountries(filtered);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h3>Multiple country</h3>
      <AutoComplete
        field="name"
        multiple
        value={selectedCountries}
        suggestions={filteredCountries}
        completeMethod={search}
        onChange={(e) => setSelectedCountries(e.value)}
        placeholder="Select multiple countries"
        style={{ width: "350px" }}
      />
    </div>
  );
}
