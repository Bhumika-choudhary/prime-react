import { useState } from "react";
import { ListBox } from "primereact/listbox";

export default function BasicDemo() {
  const [selectedCity, setSelectedCity] = useState(null);
  const cities = [
    { name: "New York", code: "NY" },
    { name: "Rome", code: "RM" },
    { name: "London", code: "LDN" },
    { name: "Istanbul", code: "IST" },
    { name: "Paris", code: "PRS" },
    { name: "Tokyo", code: "TKY" },
    { name: "Sydney", code: "SYD" },
    { name: "Berlin", code: "BER" },
    { name: "Toronto", code: "TOR" },
    { name: "Dubai", code: "DXB" },
    { name: "Singapore", code: "SGP" },
    { name: "Barcelona", code: "BCN" },
    { name: "San Francisco", code: "SF" },
    { name: "Moscow", code: "MSK" },
    { name: "Bangkok", code: "BKK" },
  ];

  return (
    <div className="card flex justify-content-center">
      <ListBox
        filter
        value={selectedCity}
        onChange={(e) => setSelectedCity(e.value)}
        options={cities}
        optionLabel="name"
        className="w-full md:w-14rem"
      />
    </div>
  );
}
